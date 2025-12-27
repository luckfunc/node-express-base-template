import { config } from '../config/env';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

type Logger = Record<LogLevel, (...args: unknown[]) => void>;

const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
const threshold = levels.indexOf(config.logLevel);

const shouldLog = (level: LogLevel): boolean => levels.indexOf(level) >= threshold;

const format = (level: LogLevel, message: unknown[]): unknown[] => [
  `[${new Date().toISOString()}] [${level.toUpperCase()}]`,
  ...message,
];

export const logger: Logger = {
  debug: (...args) => {
    if (shouldLog('debug')) {
      console.debug(...format('debug', args));
    }
  },
  info: (...args) => {
    if (shouldLog('info')) {
      console.info(...format('info', args));
    }
  },
  warn: (...args) => {
    if (shouldLog('warn')) {
      console.warn(...format('warn', args));
    }
  },
  error: (...args) => {
    if (shouldLog('error')) {
      console.error(...format('error', args));
    }
  },
};
