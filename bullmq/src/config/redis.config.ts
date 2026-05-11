import Redis from "ioredis";
import { logger } from "./logger.config";

export const redisClient = new Redis({
    host: "",
    port: 6379,
    password: "",
    maxRetriesPerRequest: null,
})

redisClient.on("connect", () => {
    logger.info("Connected to Redis successfully");
})

redisClient.on("error", (error:any) => {
    logger.error(`Redis connection error: ${error.message}`);
    switch(error.code){
        case 'ECONNREFUSED':
            logger.error(`Connection refused: ${error.message}`);
            break;
        case 'ETIMEDOUT':
            logger.error(`Connection timed out: ${error.message}`);
            break;
        case 'EHOSTUNREACH':
            logger.error(`Host unreachable: ${error.message}`);
            break;
        default:
            logger.error(`Unexpected Redis error: ${error.message}`);
    }
})

redisClient.on("reconnecting", () => {
    logger.warn("Attempting to reconnect to Redis...");
})