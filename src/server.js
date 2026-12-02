import mongoose from 'mongoose';
import app from './app.js';
import env from './config/env.config.js';
import logger from './config/logger.config.js';

const MAX_RETRIES = 5;
const RETRY_DELAY = 5000; // 5 segundos

const connectDB = async (retries = MAX_RETRIES) => {
  try {
    await mongoose.connect(env.mongoUri);
    logger.info('Conexión a MongoDB establecida');
  } catch (error) {
    logger.error(`Error al conectar a MongoDB: ${error.message}`);
    
    if (retries > 0) {
      logger.info(`Reintentando en ${RETRY_DELAY / 1000} segundos... (Intentos restantes: ${retries - 1})`);
      setTimeout(() => connectDB(retries - 1), RETRY_DELAY);
    } else {
      logger.error('No se pudo conectar a MongoDB. Abortando...');
      process.exit(1);
    }
  }
};

const startServer = async () => {
  await connectDB();

  app.listen(env.port, () => {
    logger.info(`Servidor ShipNow escuchando en el puerto ${env.port}`);
    logger.debug(`Entorno: ${env.nodeEnv}`);
  });
};

startServer();