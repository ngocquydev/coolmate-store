import { Injectable, Logger } from '@nestjs/common';
import {
  createTransport,
  type SendMailOptions,
  type Transporter,
} from 'nodemailer';
import { SendEmailDto } from './dto/send-email.dto.js';
import { buildOtpEmailTemplate } from './templates/otp-email.template.js';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly mailTransport: Transporter;

  constructor() {
    const port = Number(process.env.MAIL_PORT ?? 587);
    const secure = process.env.MAIL_SECURE === 'true' || port === 465;

    this.mailTransport = createTransport({
      host: process.env.MAIL_HOST ?? 'smtp.gmail.com',
      port,
      secure,
      auth: {
        user: process.env.MAIL_USER ?? '',
        pass: process.env.MAIL_PASS ?? '',
      },
    });
  }

  async sendEmail(data: SendEmailDto): Promise<{ success: boolean } | null> {
    const { sender, recipients, subject, html, text } = data;

    const mailOptions: SendMailOptions = {
      from: sender ?? {
        name: process.env.MAIL_FROM_NAME ?? 'Coolmate Store',
        address: process.env.MAIL_FROM_ADDRESS ?? process.env.MAIL_USER ?? '',
      },
      to: recipients,
      subject,
      html,
      text,
    };

    try {
      await this.mailTransport.sendMail(mailOptions);
      return { success: true };
    } catch (error) {
      this.logger.error(
        'Failed to send email',
        error instanceof Error ? error.stack : String(error),
      );
      return null;
    }
  }

  async sendChangePasswordOtp(
    email: string,
    otp: string,
    fullName?: string | null,
    ttlSeconds = 60,
  ): Promise<{ success: boolean } | null> {
    const { subject, html, text } = buildOtpEmailTemplate({
      fullName,
      otp,
      ttlSeconds,
    });

    return this.sendEmail({
      recipients: [{ name: fullName ?? email, address: email }],
      subject,
      html,
      text,
    });
  }
}
