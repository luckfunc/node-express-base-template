import dotenv from 'dotenv';

dotenv.config();

type AppEnv = 'development' | 'test' | 'production';

type EnvConfig = {
  env: AppEnv;
  port: number;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
};

const env = (key: string, defaultValue?: string): string => {
  const value = process.env[key];
  if (value === undefined) {
    if (defaultValue === undefined) {
      throw new Error(`Missing required env var: ${key}`);
    }
    return defaultValue;
  }
  return value;
};

const parsePort = (value: string): number => {
  const parsed = Number(value);
  if (Number.isNaN(parsed) || parsed <= 0) {
    throw new Error(`Invalid PORT: ${value}`);
  }
  return parsed;
};

const normalizeEnv = (value: string): AppEnv => {
  if (value === 'development' || value === 'test' || value === 'production') {
    return value;
  }
  return 'development';
};

const normalizeLogLevel = (value: string): EnvConfig['logLevel'] => {
  if (value === 'debug' || value === 'info' || value === 'warn' || value === 'error') {
    return value;
  }
  return 'info';
};

export const config: EnvConfig = {
  env: normalizeEnv(env('NODE_ENV', 'development')),
  port: parsePort(env('PORT', '3000')),
  logLevel: normalizeLogLevel(env('LOG_LEVEL', 'info')),
};
