import { registerAs } from '@nestjs/config';

export interface DatabaseConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  name: string;
  ssl: boolean;
}

export default registerAs(
  'database',
  (): DatabaseConfig => ({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    user: process.env.DB_USER ?? 'chainsight',
    password: process.env.DB_PASSWORD ?? 'chainsight',
    name: process.env.DB_NAME ?? 'chainsight',
    ssl: (process.env.DB_SSL ?? 'false').toLowerCase() === 'true',
  }),
);
