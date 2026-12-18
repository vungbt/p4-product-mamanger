import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  accountCopy,
  defaultNotificationCopy,
  defaultTemplate,
  formatMoney,
  mailLocaleOf,
  notificationKind,
} from '../dist/modules/mail/mail.content.js';
import { renderLayoutEmail } from '../dist/modules/mail/mail.layout.js';

const view = (overrides = {}) => ({
  locale: 'vi',
  systemName: 'P4 Store',
  kind: 'ACTION',
  kindLabel: 'Cần thao tác',
  title: 'Đặt lại mật khẩu',
  content: 'Nhấn nút bên dưới.',
  recipientName: 'Lan',
  details: [{ label: 'Hết hạn lúc', value: '10 thg 12, 2026 11:30' }],
  actionUrl: 'https://p4.itclabs.site/reset-password?token=abc&x=1',
  actionLabel: 'Đặt lại mật khẩu',
  fallbackText: 'Nếu nút không hoạt động, sao chép liên kết sau vào trình duyệt:',
  supportEmail: 'help@p4.test',
  footer: 'Cần hỗ trợ? Liên hệ {{supportEmail}}.',
  ...overrides,
});

test('the layout shows the greeting, title, details, button and footer', () => {
  const email = renderLayoutEmail(defaultTemplate('vi'), view());

  assert.equal(email.subject, '[P4 Store] Đặt lại mật khẩu');
  assert.match(email.html, /<html lang="vi"/);
  assert.match(email.html, /<p style="margin:0 0 12px 0;">Xin chào Lan,<\/p>/);
  assert.match(email.html, /<h1[^>]*>Đặt lại mật khẩu<\/h1>/);
  assert.match(email.html, /Hết hạn lúc<\/td>/);
  assert.match(email.html, /href="https:\/\/p4\.itclabs\.site\/reset-password\?token=abc&amp;x=1"/);
  assert.match(email.html, /help@p4\.test/);
  // The plain-text part starts with the visible content, not the hidden preheader.
  assert.match(email.text.trim(), /^P4 Store/);
  assert.match(email.text, /reset-password\?token=abc&x=1/);
});

test('values from users never become HTML, links or Markdown', () => {
  const hostile = '<script>alert(1)</script> [win](https://evil.test) **bold** # heading';
  const email = renderLayoutEmail(
    { subject: '{{title}}', body: '{{content}}' },
    view({
      title: 'A & B <b>',
      content: hostile,
      recipientName: hostile,
      details: [{ label: 'Note', value: hostile }],
      footer: '{{supportEmail}}',
      supportEmail: '[x](https://evil.test)',
    }),
  );

  assert.doesNotMatch(email.html, /<script>/);
  assert.doesNotMatch(email.html, /href="https:\/\/evil\.test"/);
  assert.doesNotMatch(email.html, /<strong>bold/);
  assert.doesNotMatch(email.html, /<b>/);
  // The subject is a header, not HTML: kept raw and on one line.
  assert.equal(email.subject, 'A & B <b>');
});

test('without an action the button and its fallback link are left out', () => {
  const email = renderLayoutEmail(defaultTemplate('en'), view({ locale: 'en', actionUrl: '' }));

  assert.doesNotMatch(email.html, /v:roundrect/);
  assert.doesNotMatch(email.html, /Nếu nút không hoạt động/);
  assert.match(email.html, /Hello Lan,/);
});

test('without a display name the greeting has no name', () => {
  const email = renderLayoutEmail(defaultTemplate('vi'), view({ recipientName: '' }));

  assert.match(email.html, />Xin chào,<\/p>/);
});

test('notification copy exists in both languages and picks a kind', () => {
  const types = [
    'order.placed',
    'order.confirmed',
    'order.shipment_delivered',
    'order.shipment_lost',
    'refund.succeeded',
    'refund.failed',
    'support.message',
    'stock.available',
  ];

  for (const type of types)
    for (const locale of ['vi', 'en']) {
      const copy = defaultNotificationCopy(locale, type, 'ABCD1234');

      assert.ok(copy.title && copy.content, `${type} ${locale}`);
      assert.notEqual(copy.content, defaultNotificationCopy(locale, 'unknown.type').content);
    }

  assert.equal(
    defaultNotificationCopy('vi', 'order.placed', 'ABCD1234').title,
    'Cập nhật đơn hàng #ABCD1234',
  );
  assert.equal(notificationKind('order.shipment_lost'), 'WARNING');
  assert.equal(notificationKind('order.shipment_delivered'), 'SUCCESS');
  assert.equal(notificationKind('support.message'), 'ACTION');
  assert.equal(notificationKind('order.placed'), 'INFO');
});

test('account emails and formatting follow the reader locale', () => {
  for (const purpose of ['verify_email', 'password_reset', 'email_change', 'staff_invitation'])
    for (const locale of ['vi', 'en']) assert.ok(accountCopy(locale, purpose).action);

  assert.equal(mailLocaleOf('en'), 'en');
  assert.equal(mailLocaleOf('fr'), 'vi');
  assert.equal(mailLocaleOf(null), 'vi');
  assert.match(formatMoney('vi', 125000, 'VND'), /125\.000/);
  assert.match(formatMoney('en', 125000, 'VND'), /125,000/);
});
