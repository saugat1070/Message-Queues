import { Job, Worker } from "bullmq";
import { logger } from "../../config/logger.config";
import { sleep } from "./email.worker";
import { redisClient } from "../../config/redis.config";

export const QUEUE_NAME_2 = "android-notification";

const androidNotificationWorker = new Worker(
    QUEUE_NAME_2,
    async (job:Job) => {
        logger.info(`[Start] Android notification job ${job.id} at ${new Date().toUTCString()} with data: ${JSON.stringify(job.data)}`);
        await sleep(20);
        logger.info(`[Complete] Android notification job ${job.id} at ${new Date().toUTCString()} with data: ${JSON.stringify(job.data)}`);
        return {status:"Notification sented."}
    },
    {connection: redisClient, removeOnComplete: {age: 60, limit:5}}
)