import express from "express";
import v1Router from "./Routers/v1/index.router";
import v2Router from "./Routers/v2/index.router";
import { attachCorrelationId } from "./middleware/correlation.middleware";
import { appErrorHandler, genericErrorHandler } from "./middleware/error.middleware";
import { androidNotificationQueue, emailQueue } from "./queues/queue";
import { logger } from "./config/logger.config";
// instance of express application
export const app: express.Application = express();

// Middleware to parse JSON requests
app.use(express.json());

// Middleware to attach correlation ID to each request
app.use(attachCorrelationId);
// Registering API version routers
app.use("/api/v1", v1Router);
app.use("/api/v2", v2Router);

// middleware for handling errors
app.use(appErrorHandler);
app.use(genericErrorHandler);
app.use(attachCorrelationId);

app.get("/send-email", async (req,res)=>{
    try {
        emailQueue.add("email-notification",{
            to:"user@example.com",
            subject:"Test Email",
            body:"This is a test email sent from BullMQ!"
        });
        androidNotificationQueue.add("android-notification",{
            title:"Test Notification",
            message:"This is a test notification sent from BullMQ!"
        });
        logger.info("Email added to queue successfully");
        return res.status(200).json({message: "Email added to queue successfully"});
    } catch (error:any) {
        logger.error(`Error occurred while adding email to queue: ${error.message}`);
    }
})



