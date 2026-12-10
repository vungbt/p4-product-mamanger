import type { AccountTokenPurpose } from '@p4/shared';
import { type EmailContentTemplate, type EmailDetail, EmailKind } from './mail.layout.js';

export type MailLocale = 'vi' | 'en';

export const mailLocaleOf = (locale: string | null | undefined): MailLocale =>
  locale === 'en' ? 'en' : 'vi';

/** Web pages that consume an account token from `?token=`. */
export const ACCOUNT_WEB_ROUTES: Record<AccountTokenPurpose, string> = {
  verify_email: '/verify-email',
  password_reset: '/reset-password',
  email_change: '/confirm-email-change',
  staff_invitation: '/staff/invitations/accept',
};

const COMMON = {
  vi: {
    kinds: {
      ACTION: 'Cần thao tác',
      SUCCESS: 'Hoàn tất',
      WARNING: 'Cần chú ý',
      INFO: 'Thông báo',
    },
    fallbackText: 'Nếu nút không hoạt động, sao chép liên kết sau vào trình duyệt:',
    footer:
      'Email tự động từ {{systemName}}, vui lòng không trả lời.\nCần hỗ trợ? Liên hệ {{supportEmail}}.',
    footerWithoutSupport: 'Email tự động từ {{systemName}}, vui lòng không trả lời.',
    template: {
      subject: '[{{systemName}}] {{title}}',
      body: 'Xin chào{{#recipientName}} {{recipientName}}{{/recipientName}},\n\n{{content}}',
    },
    expiresAt: 'Hết hạn lúc',
    order: 'Đơn hàng',
    total: 'Tổng tiền',
    role: 'Vai trò',
    ticket: 'Yêu cầu hỗ trợ',
    newEmail: 'Email mới',
  },
  en: {
    kinds: {
      ACTION: 'Action needed',
      SUCCESS: 'Completed',
      WARNING: 'Attention',
      INFO: 'Update',
    },
    fallbackText: 'If the button does not work, copy this link into your browser:',
    footer:
      'Automated email from {{systemName}}; please do not reply.\nNeed help? Contact {{supportEmail}}.',
    footerWithoutSupport: 'Automated email from {{systemName}}; please do not reply.',
    template: {
      subject: '[{{systemName}}] {{title}}',
      body: 'Hello{{#recipientName}} {{recipientName}}{{/recipientName}},\n\n{{content}}',
    },
    expiresAt: 'Expires at',
    order: 'Order',
    total: 'Total',
    role: 'Role',
    ticket: 'Support request',
    newEmail: 'New email',
  },
} satisfies Record<MailLocale, unknown>;

export const commonText = (locale: MailLocale) => COMMON[locale];

/** The default subject/body wrapper of every email; notification rows may override title/content. */
export const defaultTemplate = (locale: MailLocale): EmailContentTemplate =>
  COMMON[locale].template;

interface AccountCopy {
  kind: EmailKind;
  title: string;
  content: string;
  action: string;
}

const ACCOUNT: Record<MailLocale, Record<AccountTokenPurpose, AccountCopy>> = {
  vi: {
    verify_email: {
      kind: EmailKind.ACTION,
      title: 'Xác thực địa chỉ email',
      content:
        'Nhấn nút bên dưới để xác thực email cho tài khoản của bạn. Nếu bạn không tạo tài khoản, hãy bỏ qua email này.',
      action: 'Xác thực email',
    },
    password_reset: {
      kind: EmailKind.ACTION,
      title: 'Đặt lại mật khẩu',
      content:
        'Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn. Nếu không phải bạn, hãy bỏ qua email này, mật khẩu sẽ không thay đổi.',
      action: 'Đặt lại mật khẩu',
    },
    email_change: {
      kind: EmailKind.ACTION,
      title: 'Xác nhận email mới',
      content:
        'Nhấn nút bên dưới để dùng địa chỉ này cho tài khoản của bạn. Nếu bạn không yêu cầu đổi email, hãy bỏ qua email này.',
      action: 'Xác nhận email mới',
    },
    staff_invitation: {
      kind: EmailKind.ACTION,
      title: 'Lời mời tham gia quản trị cửa hàng',
      content:
        'Bạn được mời làm nhân viên quản trị cửa hàng. Đăng nhập bằng tài khoản này rồi nhấn nút bên dưới để nhận lời mời.',
      action: 'Nhận lời mời',
    },
  },
  en: {
    verify_email: {
      kind: EmailKind.ACTION,
      title: 'Verify your email address',
      content:
        'Click the button below to verify the email of your account. If you did not create an account, ignore this email.',
      action: 'Verify email',
    },
    password_reset: {
      kind: EmailKind.ACTION,
      title: 'Reset your password',
      content:
        'We received a request to reset the password of your account. If it was not you, ignore this email; your password stays the same.',
      action: 'Reset password',
    },
    email_change: {
      kind: EmailKind.ACTION,
      title: 'Confirm your new email',
      content:
        'Click the button below to use this address for your account. If you did not ask to change your email, ignore this email.',
      action: 'Confirm new email',
    },
    staff_invitation: {
      kind: EmailKind.ACTION,
      title: 'Invitation to manage the store',
      content:
        'You are invited to join the store staff. Sign in with this account, then click the button below to accept.',
      action: 'Accept invitation',
    },
  },
};

export const accountCopy = (locale: MailLocale, purpose: AccountTokenPurpose) =>
  ACCOUNT[locale][purpose];

interface NotificationCopy {
  title: string;
  content: string;
}

/** Order events: a status sentence each; the title says which order it is about. */
const ORDER_STATUS: Record<MailLocale, Record<string, string>> = {
  vi: {
    'order.placed': 'Chúng tôi đã nhận được đơn hàng của bạn và sẽ báo khi đơn được xác nhận.',
    'order.confirmed': 'Đơn hàng của bạn đã được xác nhận.',
    'order.processing': 'Đơn hàng của bạn đang được chuẩn bị.',
    'order.completed': 'Đơn hàng của bạn đã hoàn tất. Cảm ơn bạn đã mua sắm!',
    'order.expired': 'Đơn hàng đã hết hạn vì chưa được thanh toán kịp thời.',
    'order.payment_received': 'Chúng tôi đã nhận được thanh toán cho đơn hàng của bạn.',
    'order.cancellation_requested': 'Chúng tôi đã nhận được yêu cầu huỷ đơn của bạn.',
    'order.cancellation_approved': 'Yêu cầu huỷ đơn của bạn đã được chấp nhận.',
    'order.cancellation_rejected': 'Yêu cầu huỷ đơn của bạn chưa được chấp nhận.',
    'order.return_requested': 'Chúng tôi đã nhận được yêu cầu trả hàng của bạn.',
    'order.return_approved': 'Yêu cầu trả hàng của bạn đã được chấp nhận.',
    'order.return_rejected': 'Yêu cầu trả hàng của bạn chưa được chấp nhận.',
    'order.return_in_transit': 'Hàng trả của bạn đang được vận chuyển về cửa hàng.',
    'order.return_received': 'Cửa hàng đã nhận được hàng trả của bạn.',
    'order.return_inspected': 'Cửa hàng đã kiểm tra hàng trả của bạn.',
    'order.return_completed': 'Yêu cầu trả hàng của bạn đã hoàn tất.',
    'order.shipment_created': 'Đơn hàng của bạn đã được tạo vận đơn.',
    'order.shipment_packed': 'Đơn hàng của bạn đã được đóng gói.',
    'order.shipment_ready_for_pickup': 'Đơn hàng đã sẵn sàng để bàn giao cho đơn vị vận chuyển.',
    'order.shipment_in_transit': 'Đơn hàng của bạn đang được vận chuyển.',
    'order.shipment_out_for_delivery': 'Đơn hàng đang được giao tới bạn.',
    'order.shipment_delivered': 'Đơn hàng đã được giao thành công.',
    'order.shipment_delivery_failed':
      'Giao hàng chưa thành công. Chúng tôi sẽ liên hệ để giao lại.',
    'order.shipment_returned': 'Đơn hàng đã bị hoàn về cửa hàng.',
    'order.shipment_lost': 'Kiện hàng bị thất lạc. Chúng tôi sẽ liên hệ với bạn để xử lý.',
    'order.shipment_cancelled': 'Vận đơn của đơn hàng đã bị huỷ.',
    'refund.succeeded': 'Khoản hoàn tiền cho đơn hàng của bạn đã được xử lý thành công.',
    'refund.failed':
      'Hoàn tiền cho đơn hàng của bạn chưa thành công. Chúng tôi sẽ liên hệ để xử lý.',
  },
  en: {
    'order.placed': 'We received your order and will let you know once it is confirmed.',
    'order.confirmed': 'Your order has been confirmed.',
    'order.processing': 'Your order is being prepared.',
    'order.completed': 'Your order is complete. Thank you for shopping with us!',
    'order.expired': 'Your order expired because it was not paid in time.',
    'order.payment_received': 'We received the payment for your order.',
    'order.cancellation_requested': 'We received your cancellation request.',
    'order.cancellation_approved': 'Your cancellation request was approved.',
    'order.cancellation_rejected': 'Your cancellation request was not approved.',
    'order.return_requested': 'We received your return request.',
    'order.return_approved': 'Your return request was approved.',
    'order.return_rejected': 'Your return request was not approved.',
    'order.return_in_transit': 'Your return is on its way to the store.',
    'order.return_received': 'The store received your return.',
    'order.return_inspected': 'The store has inspected your return.',
    'order.return_completed': 'Your return is complete.',
    'order.shipment_created': 'A shipment was created for your order.',
    'order.shipment_packed': 'Your order has been packed.',
    'order.shipment_ready_for_pickup': 'Your order is ready to hand over to the carrier.',
    'order.shipment_in_transit': 'Your order is in transit.',
    'order.shipment_out_for_delivery': 'Your order is out for delivery.',
    'order.shipment_delivered': 'Your order has been delivered.',
    'order.shipment_delivery_failed':
      'The delivery did not succeed. We will contact you to deliver it again.',
    'order.shipment_returned': 'Your order was returned to the store.',
    'order.shipment_lost': 'Your parcel was lost. We will contact you to sort it out.',
    'order.shipment_cancelled': 'The shipment of your order was cancelled.',
    'refund.succeeded': 'The refund for your order was processed successfully.',
    'refund.failed': 'The refund for your order did not go through. We will contact you about it.',
  },
};

const OTHER: Record<MailLocale, Record<string, NotificationCopy>> = {
  vi: {
    'support.message': {
      title: 'Tin nhắn hỗ trợ mới',
      content: 'Có tin nhắn mới trong yêu cầu hỗ trợ. Nhấn nút bên dưới để xem và trả lời.',
    },
    'stock.available': {
      title: 'Sản phẩm đã có hàng trở lại',
      content: 'Sản phẩm bạn đăng ký theo dõi đã có hàng trở lại.',
    },
  },
  en: {
    'support.message': {
      title: 'New support message',
      content:
        'There is a new message on a support request. Click the button below to read and reply.',
    },
    'stock.available': {
      title: 'Back in stock',
      content: 'A product you are watching is back in stock.',
    },
  },
};

const NOTIFICATION_ACTION: Record<MailLocale, Record<string, string>> = {
  vi: { order: 'Xem đơn hàng', 'support.message': 'Xem tin nhắn', 'stock.available': 'Mua ngay' },
  en: { order: 'View order', 'support.message': 'View message', 'stock.available': 'Shop now' },
};

const GENERIC: Record<MailLocale, NotificationCopy> = {
  vi: { title: 'Cập nhật mới', content: 'Tài khoản của bạn có cập nhật mới.' },
  en: { title: 'New update', content: 'There is a new update for your account.' },
};

const SUCCESS_TYPES = new Set([
  'order.confirmed',
  'order.completed',
  'order.payment_received',
  'order.cancellation_approved',
  'order.return_approved',
  'order.return_completed',
  'order.shipment_delivered',
  'refund.succeeded',
  'stock.available',
]);

const WARNING_TYPES = new Set([
  'order.expired',
  'order.cancellation_rejected',
  'order.return_rejected',
  'order.shipment_delivery_failed',
  'order.shipment_returned',
  'order.shipment_lost',
  'order.shipment_cancelled',
  'refund.failed',
]);

const isOrderType = (type: string) => type in ORDER_STATUS.vi;

export function notificationKind(type: string): EmailKind {
  if (type === 'support.message') return EmailKind.ACTION;
  if (SUCCESS_TYPES.has(type)) return EmailKind.SUCCESS;
  if (WARNING_TYPES.has(type)) return EmailKind.WARNING;

  return EmailKind.INFO;
}

/** In-app and email copy of a notification when no admin template exists for it. */
export function defaultNotificationCopy(
  locale: MailLocale,
  type: string,
  orderCode?: string,
): NotificationCopy {
  if (isOrderType(type)) {
    const title = locale === 'vi' ? 'Cập nhật đơn hàng' : 'Order update';

    return {
      title: orderCode ? `${title} #${orderCode}` : title,
      content: ORDER_STATUS[locale][type] ?? GENERIC[locale].content,
    };
  }

  return OTHER[locale][type] ?? GENERIC[locale];
}

export const notificationAction = (locale: MailLocale, type: string) =>
  NOTIFICATION_ACTION[locale][isOrderType(type) ? 'order' : type] ??
  (locale === 'vi' ? 'Xem chi tiết' : 'View details');

/** Short, readable order reference: the first block of its id. */
export const orderCodeOf = (orderId: string) => orderId.slice(0, 8).toUpperCase();

export function formatMoney(locale: MailLocale, amount: number, currency: string) {
  return new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency.toUpperCase() === 'VND' ? 0 : 2,
  }).format(amount);
}

export function formatDateTime(locale: MailLocale, date: Date, timeZone: string) {
  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone,
  }).format(date);
}

export function orderDetails(
  locale: MailLocale,
  order: { id: string; total: number; currency: string },
): EmailDetail[] {
  const text = COMMON[locale];

  return [
    { label: text.order, value: `#${orderCodeOf(order.id)}` },
    { label: text.total, value: formatMoney(locale, Number(order.total), order.currency) },
  ];
}
