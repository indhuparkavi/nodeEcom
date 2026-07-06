"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
class EmailService {
    constructor() {
        // Validate environment variables
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
            console.error('❌ EMAIL_USER or EMAIL_PASSWORD is not set in .env file');
        }
        this.transporter = nodemailer_1.default.createTransport({
            service: process.env.EMAIL_SERVICE || 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD,
            },
        });
        // Verify transporter connection
        this.transporter.verify((error, success) => {
            if (error) {
                console.error('❌ Email transporter verification failed:', error);
            }
            else {
                console.log('✅ Email transporter is ready to send emails');
            }
        });
    }
    async sendSignUpNotification(email, userName = 'User') {
        try {
            if (!email) {
                console.warn('⚠️ No email provided for sign-up notification');
                return;
            }
            console.log(`📧 Attempting to send sign-up email to ${email}...`);
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Welcome to Our Platform - Sign Up Successful',
                html: this.getSignUpEmailTemplate(userName),
            };
            const info = await this.transporter.sendMail(mailOptions);
            console.log(`✅ Sign-up notification email sent successfully to ${email}`);
            console.log(`📬 Message ID: ${info.messageId}`);
        }
        catch (error) {
            console.error(`❌ Failed to send sign-up email to ${email}:`, error);
            // Don't throw error - email failure shouldn't block user registration
        }
    }
    getSignUpEmailTemplate(userName) {
        return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 5px; }
            .content { padding: 20px; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome!</h1>
            </div>
            <div class="content">
              <p>Hi ${userName},</p>
              <p>Congratulations! Your account has been successfully created. You can now log in and explore all the features we have to offer.</p>
              <p><strong>What's next?</strong></p>
              <ul>
                <li>Complete your profile</li>
                <li>Explore our services</li>
                <li>Connect with the community</li>
              </ul>
              <p>If you didn't create this account, please contact our support team immediately.</p>
              <p>Best regards,<br>The Team</p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Our Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;
    }
}
exports.EmailService = EmailService;
//# sourceMappingURL=emailService.js.map