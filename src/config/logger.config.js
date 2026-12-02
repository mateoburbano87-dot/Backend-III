import winston from 'winston';
import 'winston-daily-rotate-file';
import env from './env.config.js';

// Formato para los logs
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.printf(({ timestamp, level, message }) => {
    return `${timestamp} [${level.toUpperCase()}]: ${message}`;
  })
);

// Transporte para errores (solo guarda nivel error)
const errorFileTransport = new winston.transports.DailyRotateFile({
  filename: 'logs/error-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  level: 'error',
  maxFiles: '14d',
});

// Transporte para todo el combined (info, error, etc)
const combinedFileTransport = new winston.transports.DailyRotateFile({
  filename: 'logs/combined-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  maxFiles: '14d',
});

const transports = [errorFileTransport, combinedFileTransport];

// Si estamos en desarrollo, también mostramos por consola
if (env.nodeEnv === 'development') {
  transports.push(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        logFormat
      ),
    })
  );
}

const logger = winston.createLogger({
  level: env.logLevel,
  format: logFormat,
  transports,
});

export default logger;