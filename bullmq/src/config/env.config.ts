import dotenv from "dotenv";
import { logger } from "./logger.config";

dotenv.config({
    path: ".env"
});

interface EnvConfig {
    PORT: number,
    NODE_ENV: string,
    emailUser: string,
    emailPassword: string,
}
logger.info("Environment variables loaded successfully");
export const Env : EnvConfig = {
    PORT: Number(process.env.PORT) || 3000,
    NODE_ENV: process.env.NODE_ENV || "development",
    emailUser: process.env.EMAIL_SERVICE_USER || "",
    emailPassword: process.env.EMAIL_SERVICE_PASSWORD || "",
}