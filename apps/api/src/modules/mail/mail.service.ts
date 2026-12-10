import { env } from '@/configs/env.js';
import { ShopSettingsModel } from '@/sequelize/models/index.js';
import { commonText, defaultTemplate, type MailLocale } from './mail.content.js';
import {
  type EmailContentTemplate,
  type EmailDetail,
  type EmailKind,
  renderLayoutEmail,
} from './mail.layout.js';
import { sendMail } from './mail.transport.js';

export interface LayoutEmail {
  to: string;
  /** Stable per delivery (the job id): retries reuse the same Message-ID. */
  key: string;
  locale: MailLocale;
  recipientName: string;
  kind: EmailKind;
  title: string;
  content: string;
  details?: EmailDetail[];
  /** A web path (`/shop/orders/…`) or an absolute URL. */
  action?: { label: string; href: string };
  template?: EmailContentTemplate;
}

/** A web path becomes a link on the public web origin; absolute URLs are kept. */
export const webUrlOf = (href: string) => new URL(href, `${env.webUrl}/`).toString();

/** The name greeted in an email; without a display name the greeting has no name. */
export const recipientNameOf = (user: { displayName: string | null }) =>
  user.displayName?.trim() ?? '';

/** Renders the email in the shared layout with the shop's name and support address, then sends it. */
export async function sendLayoutEmail(email: LayoutEmail) {
  const shop = await ShopSettingsModel.findByPk('shop');
  const text = commonText(email.locale);
  const supportEmail = shop?.supportEmail?.trim() ?? '';
  const rendered = renderLayoutEmail(email.template ?? defaultTemplate(email.locale), {
    locale: email.locale,
    systemName: shop?.name?.trim() || 'P4 Store',
    kind: email.kind,
    kindLabel: text.kinds[email.kind],
    title: email.title,
    content: email.content,
    recipientName: email.recipientName,
    details: email.details ?? [],
    actionUrl: email.action ? webUrlOf(email.action.href) : '',
    actionLabel: email.action?.label ?? '',
    fallbackText: text.fallbackText,
    supportEmail,
    footer: supportEmail ? text.footer : text.footerWithoutSupport,
  });

  return sendMail({ to: email.to, key: email.key, ...rendered });
}
