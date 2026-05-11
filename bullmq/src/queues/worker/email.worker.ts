import { Job, Worker } from "bullmq";
import { logger } from "../../config/logger.config";
import { redisClient } from "../../config/redis.config";

export const QUEUE_NAME = "email-notification";

export const sleep = (s:number) => new Promise(resolve => setTimeout(resolve, s*1000) )

const emailWorker = new Worker(
    QUEUE_NAME,
    async (job: Job) => {
        logger.info(`[Start] job ${job.id} at ${new Date().toUTCString()} with data: ${JSON.stringify(job.data)}`);
        console.log(`[Start] job ${job.id} at ${new Date().toUTCString()} with data: ${JSON.stringify(job.data)}`);
        await sleep(20)
        console.log(`[END] job ${job.id} at ${new Date().toUTCString()} with data: ${JSON.stringify(job.data)}`);
        logger.info(`[Complete] job ${job.id} at ${new Date().toUTCString()} with data: ${JSON.stringify(job.data)}`);
        return {status: "success"};
    },
    {
        connection: redisClient,
        removeOnComplete: {
            age: 60,
            limit:5
        },
    }
);



emailWorker.on("active",(job:Job)=>{
    logger.info(`Job ${job.id} is now active and being processed`);
})

emailWorker.on("progress",(job:Job)=>{
    logger.info(`Job ${job.id} is in progress`);
})

emailWorker.on("completed",(job:Job)=>{
    logger.info(`Job ${job.id} completed successfully with result: ${JSON.stringify(job.returnvalue)}`);
})

emailWorker.on("failed",(job:any, error:Error,prev:string)=>{
    logger.error(`Job ${job.id} failed with error: ${error.message}`);
});
