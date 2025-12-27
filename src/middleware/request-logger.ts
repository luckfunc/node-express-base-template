import morgan from 'morgan';
import { config } from '../config/env';
import { logger } from '../utils/logger';

const stream = {
  write: (message: string): void => {
    logger.info(message.trim());
  },
};

const skip = (): boolean => config.env === 'test';

export const requestLogger = morgan('dev', { stream, skip });
