import { registerAs } from '@nestjs/config';

export interface AppConfig {
  name: string;
  env: string;
  port: number;
  globalPrefix: string;
  swaggerEnabled: boolean;
}

export default registerAs<AppConfig>('app', () => ({
  name: process.env.APP_NAME ?? 'Ingressos API',
  env: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.APP_PORT ?? 3000),
  globalPrefix: process.env.APP_GLOBAL_PREFIX ?? 'api',
  swaggerEnabled:
    (process.env.APP_SWAGGER ?? 'true').toLowerCase() === 'true',
}));
