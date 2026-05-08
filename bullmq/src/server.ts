import { app } from "./main";
import { Env } from "./config/env.config";
import { logger } from "./config/logger.config";
import { redisClient } from "./config/redis.config";
const loadRequiredModules = async ()=>{
    await redisClient.ping()
}
const startServer = async ()=>{
    const PORT = Env.PORT;
    app.listen(PORT,()=>{
        logger.info(`Server is running on port ${PORT} in ${Env.NODE_ENV} mode`)
    })

    await loadRequiredModules();

}

startServer().catch((error: Error)=>{
    logger.error("Error starting the server", {error: error.message});
    process.exit(1);
})