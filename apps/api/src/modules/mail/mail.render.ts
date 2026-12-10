import { convert } from 'html-to-text';
import markdownIt, { type MarkdownIt } from 'markdown-it';
import Mustache from 'mustache';

/** Inline style per HTML tag: email clients drop `<style>` rules, so Markdown output carries its own. */
export type MarkdownStyles = Record<string, string>;

export interface EmailBlock {
  markdown: string;
  styles?: MarkdownStyles;
}

export interface EmailTemplate {
  /** Mustache, rendered raw and kept on one line. */
  subject: string;
  /** Mustache Markdown; every value is escaped for Markdown before it is parsed. */
  blocks: Record<string, EmailBlock>;
  /** Mustache HTML; blocks are inserted with `{{{name}}}`, other values are HTML-escaped. */
  layout: string;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

const NO_STYLES: MarkdownStyles = {};

const MARKDOWN_SPECIAL = /[\\`*_{}[\]()#+\-.!|<>~]/g;

/** The preheader is hidden in clients but must not lead the plain-text version. */
const HIDDEN_BLOCK = /<div[^>]*display:\s*none[^>]*>[\s\S]*?<\/div>/i;

const keepRaw = (value: unknown) => String(value);

const HTML_SPECIAL: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Only what HTML needs: Mustache's default also encodes `/` and `=`, which garbles links. */
const escapeHtml = (value: unknown) =>
  String(value).replace(/[&<>"']/g, (char) => HTML_SPECIAL[char] ?? char);

/** A value such as a name or an order note never becomes a link, heading or HTML. */
const escapeMarkdown = (value: unknown) => String(value).replace(MARKDOWN_SPECIAL, '\\$&');

const markdownByStyles = new WeakMap<MarkdownStyles, MarkdownIt>();

function markdownFor(styles: MarkdownStyles) {
  const cached = markdownByStyles.get(styles);

  if (cached) return cached;

  const markdown = markdownIt({ html: false, breaks: true });

  markdown.core.ruler.push('email_inline_styles', (state) => {
    for (const token of state.tokens.flatMap((item) => [item, ...(item.children ?? [])])) {
      const style = styles[token.tag];

      if (token.nesting === -1 || !style) continue;

      token.attrSet('style', style);

      if (token.tag === 'a') token.attrSet('target', '_blank');
    }
  });
  markdownByStyles.set(styles, markdown);

  return markdown;
}

export function htmlToText(html: string) {
  return convert(html.replace(HIDDEN_BLOCK, ''), {
    wordwrap: 100,
    selectors: [
      { selector: 'title', format: 'skip' },
      { selector: 'h1', options: { uppercase: false } },
      { selector: 'a', options: { hideLinkHrefIfSameAsText: true } },
    ],
  });
}

/** Renders the subject, the Markdown blocks and the layout, plus a plain-text version. */
export function renderEmail(template: EmailTemplate, data: Record<string, unknown>): RenderedEmail {
  const writer = new Mustache.Writer();
  const subject = writer
    .render(template.subject, data, {}, { escape: keepRaw })
    .replace(/[\r\n]+/g, ' ')
    .trim();
  const blocks = Object.fromEntries(
    Object.entries(template.blocks).map(([name, block]) => [
      name,
      markdownFor(block.styles ?? NO_STYLES)
        .render(writer.render(block.markdown, data, {}, { escape: escapeMarkdown }))
        .trim(),
    ]),
  );
  const html = writer.render(
    template.layout,
    { ...data, ...blocks, subject },
    {},
    { escape: escapeHtml },
  );

  return { subject, html, text: htmlToText(html) };
}
