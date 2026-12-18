import { BaseError } from '@p4/server-core';
import nodemailer, { type Transporter } from 'nodemailer';
import { env } from '@/configs/env.js';

export interface MailMessage {
  to: string;
  subject: string;
  html: string;
  /** Plain-text alternative for clients that do not show HTML. */
  text: string;
  /** Stable per delivery: every retry sends the same Message-ID, so receivers can drop repeats. */
  key: string;
}

let mailer: Transporter | undefined;

function transport() {
  mailer ??= nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    // Production never sends credentials or account links over a plain connection.
    requireTLS: env.isProd && !env.smtp.secure,
    auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.password } : undefined,
    connectionTimeout: 30_000,
    greetingTimeout: 30_000,
    socketTimeout: 60_000,
  });

  return mailer;
}

/** Sends one email through the SMTP relay; returns the Message-ID it used. */
export async function sendMail(message: MailMessage) {
  if (!env.smtp.host)
    throw new BaseError('mail_provider_not_configured', 503, 'mail_provider_not_configured');

  const domain = env.smtp.from.split('@')[1] || 'p4.local';
  const messageId = `<${message.key}@${domain}>`;

  try {
    await transport().sendMail({
      from: env.smtp.from,
      to: message.to,
      subject: message.subject,
      html: message.html,
      text: message.text,
      messageId,
    });
  } catch (error) {
    const code =
      error && typeof error === 'object' && 'responseCode' in error ? error.responseCode : null;
    // The code lands on the job (last_error_code): `smtp_535` (bad login) reads at a glance.
    const reason = typeof code === 'number' ? `smtp_${code}` : 'smtp_unavailable';

    throw new BaseError(reason, 502, reason);
  }

  return messageId;
}
