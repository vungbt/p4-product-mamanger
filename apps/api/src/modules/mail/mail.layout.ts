import { type MarkdownStyles, renderEmail } from './mail.render.js';

/** Be Vietnam Pro where installed (the web font), else the safe email stack. */
const FONT = "'Be Vietnam Pro',Arial,Helvetica,sans-serif";

/** The P4 Ember palette (`p4-theme.css`): orange brand on a cool neutral page. */
const COLORS = {
  page: '#edf2f7',
  card: '#ffffff',
  soft: '#f7f9fb',
  border: '#e3e2dc',
  brand: '#c2410c',
  textStrong: '#1f1d1b',
  text: '#292724',
  muted: '#68645f',
  quote: '#57534e',
  link: '#c2410c',
  onAccent: '#ffffff',
} as const;

const DARK = {
  page: '#121110',
  card: '#1c1a18',
  soft: '#24211f',
  text: '#ece9e4',
  muted: '#a8a29e',
  border: '#3a3532',
} as const;

export const EmailKind = {
  /** The reader has to do something: verify, reset, accept, answer. */
  ACTION: 'ACTION',
  SUCCESS: 'SUCCESS',
  /** Something failed or was refused. */
  WARNING: 'WARNING',
  INFO: 'INFO',
} as const;

export type EmailKind = (typeof EmailKind)[keyof typeof EmailKind];

export interface KindStyle {
  accentColor: string;
  badgeBackground: string;
  badgeColor: string;
}

export const KIND_STYLES: Record<EmailKind, KindStyle> = {
  ACTION: { accentColor: COLORS.brand, badgeBackground: '#ffedd5', badgeColor: '#9a3412' },
  SUCCESS: { accentColor: '#15803d', badgeBackground: '#dcfce7', badgeColor: '#166534' },
  WARNING: { accentColor: '#b91c1c', badgeBackground: '#fee2e2', badgeColor: '#991b1b' },
  INFO: { accentColor: '#334155', badgeBackground: '#e2e8f0', badgeColor: '#1e293b' },
};

const BODY_STYLES: MarkdownStyles = {
  p: 'margin:0 0 12px 0;',
  a: `color:${COLORS.link};text-decoration:underline;`,
  ul: 'margin:0 0 12px 0;padding-left:20px;',
  ol: 'margin:0 0 12px 0;padding-left:20px;',
  li: 'margin:0 0 4px 0;',
  blockquote: `margin:0 0 12px 0;padding:8px 12px;border-left:4px solid ${COLORS.border};color:${COLORS.quote};`,
};

const FOOTER_STYLES: MarkdownStyles = {
  p: 'margin:0 0 6px 0;',
  a: `color:${COLORS.muted};`,
};

export interface EmailDetail {
  label: string;
  value: string;
}

/** Everything the layout shows; strings are plain text and are escaped when rendered. */
export interface EmailView {
  locale: string;
  systemName: string;
  kind: EmailKind;
  kindLabel: string;
  title: string;
  /** Plain text: becomes Markdown-escaped paragraphs inside the body block. */
  content: string;
  recipientName: string;
  details: EmailDetail[];
  actionUrl: string;
  actionLabel: string;
  /** "If the button does not work…" in the reader's language. */
  fallbackText: string;
  supportEmail: string;
  /** Markdown with Mustache values (`{{systemName}}`, `{{supportEmail}}`), escaped like the body. */
  footer: string;
}

/** A template an admin (or the code defaults) supplies: Mustache over the view's values. */
export interface EmailContentTemplate {
  subject: string;
  /** Markdown, e.g. `Xin chào {{recipientName}},\n\n{{content}}`. */
  body: string;
}

const LAYOUT = `<!doctype html>
<html lang="{{locale}}" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>{{subject}}</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>
  table { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
  td, p, a, span { font-family: Arial, Helvetica, sans-serif; mso-line-height-rule: exactly; }
</style>
<![endif]-->
<style>
  body { margin: 0; padding: 0; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table { border-collapse: collapse; }
  a { color: ${COLORS.link}; }
  @media only screen and (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 20px !important; padding-right: 20px !important; }
    .detail-label { display: block !important; width: 100% !important; padding-bottom: 2px !important; }
    .detail-value { display: block !important; width: 100% !important; padding-top: 0 !important; }
  }
  @media (prefers-color-scheme: dark) {
    .bg-page { background-color: ${DARK.page} !important; }
    .bg-card { background-color: ${DARK.card} !important; }
    .bg-soft { background-color: ${DARK.soft} !important; }
    .text-main { color: ${DARK.text} !important; }
    .text-muted { color: ${DARK.muted} !important; }
    .border { border-color: ${DARK.border} !important; }
  }
</style>
</head>
<body class="bg-page" style="margin:0;padding:0;background-color:${COLORS.page};">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">{{content}}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-page" style="background-color:${COLORS.page};">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="container" style="width:600px;max-width:600px;">

          <tr>
            <td class="px" style="padding:0 8px 16px 8px;font-family:${FONT};font-size:16px;font-weight:bold;color:${COLORS.brand};">
              <span style="color:${COLORS.brand};">{{systemName}}</span>
            </td>
          </tr>

          <tr>
            <td class="bg-card border" style="background-color:${COLORS.card};border:1px solid ${COLORS.border};border-radius:10px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <!-- Its own cell, not border-top: dark mode recolours borders and would drop the accent. -->
                  <td height="4" style="height:4px;font-size:0;line-height:0;background-color:{{accentColor}};border-radius:10px 10px 0 0;">&nbsp;</td>
                </tr>
                <tr>
                  <td class="px" style="padding:28px 32px 8px 32px;font-family:${FONT};">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:{{badgeBackground}};color:{{badgeColor}};font-size:12px;font-weight:bold;letter-spacing:0.2px;">{{kindLabel}}</span>
                  </td>
                </tr>
                <tr>
                  <td class="px text-main" style="padding:12px 32px 0 32px;font-family:${FONT};font-size:20px;line-height:28px;font-weight:bold;color:${COLORS.textStrong};">
                    <h1 style="margin:0;font-size:20px;line-height:28px;font-weight:bold;">{{title}}</h1>
                  </td>
                </tr>
                <tr>
                  <td class="px text-main" style="padding:16px 32px 0 32px;font-family:${FONT};font-size:15px;line-height:24px;color:${COLORS.text};">
                    {{{body}}}
                  </td>
                </tr>

                {{#hasDetails}}
                <tr>
                  <td class="px" style="padding:8px 32px 0 32px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-soft border" style="background-color:${COLORS.soft};border:1px solid ${COLORS.border};border-radius:8px;">
                      {{#details}}
                      <tr>
                        <td class="detail-label text-muted" width="38%" valign="top" style="padding:10px 16px;font-family:${FONT};font-size:13px;line-height:20px;color:${COLORS.muted};">{{label}}</td>
                        <td class="detail-value text-main" valign="top" style="padding:10px 16px;font-family:${FONT};font-size:14px;line-height:20px;color:${COLORS.textStrong};font-weight:bold;">{{value}}</td>
                      </tr>
                      {{/details}}
                    </table>
                  </td>
                </tr>
                {{/hasDetails}}

                {{#actionUrl}}
                <tr>
                  <td class="px" align="left" style="padding:28px 32px 0 32px;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="{{actionUrl}}" style="height:44px;v-text-anchor:middle;width:240px;" arcsize="14%" stroke="f" fillcolor="{{accentColor}}">
                      <w:anchorlock/>
                      <center style="color:${COLORS.onAccent};font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;">{{actionLabel}}</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="{{actionUrl}}" target="_blank" style="display:inline-block;background-color:{{accentColor}};color:${COLORS.onAccent};font-family:${FONT};font-size:15px;font-weight:bold;line-height:44px;text-align:center;text-decoration:none;padding:0 28px;border-radius:6px;mso-hide:all;">{{actionLabel}}</a>
                    <!--<![endif]-->
                  </td>
                </tr>
                <tr>
                  <td class="px text-muted" style="padding:16px 32px 0 32px;font-family:${FONT};font-size:12px;line-height:18px;color:${COLORS.muted};">
                    {{fallbackText}}<br>
                    <a href="{{actionUrl}}" style="color:${COLORS.link};word-break:break-all;">{{actionUrl}}</a>
                  </td>
                </tr>
                {{/actionUrl}}

                <tr>
                  <td style="padding:28px 0 0 0;font-size:0;line-height:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td class="px text-muted" style="padding:20px 8px 0 8px;font-family:${FONT};font-size:12px;line-height:18px;color:${COLORS.muted};">
              {{{footer}}}
            </td>
          </tr>

        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;

/** Renders one email in the shared layout: template body and footer as Markdown, view values escaped. */
export function renderLayoutEmail(template: EmailContentTemplate, view: EmailView) {
  return renderEmail(
    {
      subject: template.subject,
      layout: LAYOUT,
      blocks: {
        body: { markdown: template.body, styles: BODY_STYLES },
        footer: { markdown: view.footer, styles: FOOTER_STYLES },
      },
    },
    { ...view, ...KIND_STYLES[view.kind], hasDetails: view.details.length > 0 },
  );
}
