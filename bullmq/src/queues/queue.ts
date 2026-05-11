import { Queue } from "bullmq";
import { redisClient } from "../config/redis.config";
import { QUEUE_NAME } from "./worker/email.worker";
import { QUEUE_NAME_2 } from "./worker/anroid.notification";
export const emailQueue = new Queue(QUEUE_NAME, { connection: redisClient });

export const androidNotificationQueue = new Queue(QUEUE_NAME_2, { connection: redisClient });

