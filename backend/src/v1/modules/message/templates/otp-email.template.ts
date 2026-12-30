export interface OtpEmailTemplateParams {
  fullName?: string | null;
  otp: string;
  ttlSeconds?: number;
}

export interface EmailTemplateContent {
  subject: string;
  html: string;
  text: string;
}

export function buildOtpEmailTemplate({
  fullName,
  otp,
  ttlSeconds = 60,
}: OtpEmailTemplateParams): EmailTemplateContent {
  const greeting = fullName ? `Xin chào <b>${fullName}</b>,` : 'Xin chào,';

  return {
    subject: 'Mã xác nhận đổi mật khẩu - Coolmate Store',
    html: `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; color: #18181b;">
        <h2 style="margin: 0 0 12px; font-size: 20px; color: #111827;">
          Xác nhận đổi mật khẩu
        </h2>
        <p style="margin: 0 0 12px; font-size: 14px; line-height: 1.5;">
          ${greeting}
        </p>
        <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.5;">
          Bạn vừa yêu cầu đổi mật khẩu tài khoản Coolmate Store. Vui lòng nhập mã xác nhận bên dưới để tiếp tục:
        </p>
        <div style="margin: 16px 0; padding: 14px; background-color: #f4f4f5; border-radius: 8px; text-align: center;">
          <span style="font-size: 28px; font-weight: 700; letter-spacing: 8px; color: #1d4ed8;">
            ${otp}
          </span>
        </div>
        <p style="margin: 0 0 8px; font-size: 13px; color: #52525b;">
          Mã OTP có hiệu lực trong <b>${ttlSeconds} giây</b>.
        </p>
        <p style="margin: 0; font-size: 12px; color: #71717a;">
          Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này.
        </p>
      </div>
    `.trim(),
    text: `Mã OTP đổi mật khẩu Coolmate Store của bạn là ${otp} (hiệu lực ${ttlSeconds} giây).`,
  };
}
