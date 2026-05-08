import { logger } from "../../config/logger.config";
import { transporter } from "../../config/mailer.config";

class MailerService {
    private transporter = transporter;
    async sendEmail(to: string, subject: string, body: any) : Promise<void> {
        try {
            await this.transporter.sendMail({
                from: process.env.EMAIL,
                to,
                subject,
                html: body
            });
            logger.info(`Email sent to ${to} with subject: ${subject}`);
        } catch (error:any) {
            logger.error(`Error sending email to ${to}: ${error.message}`);
            switch(error.code){
                case 'EAUTH':
                    logger.error(`Authentication failed for ${to}: ${error.message}`);
                    break;
                case 'ENOTFOUND':
                    logger.error(`SMTP server not found for ${to}: ${error.message}`);
                    break;
                case 'ETIMEDOUT':
                    logger.error(`Connection timed out for ${to}: ${error.message}`);
                    break;
                case 'EENVELOPE':
                    logger.error(`Invalid email address for ${to}: ${error.message}`);
                    break;
                default:
                    logger.error(`Unexpected error for ${to}: ${error.message}`);
            }
        }
    }
}