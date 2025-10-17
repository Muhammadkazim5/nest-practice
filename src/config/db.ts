import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export const dbConfig = (config: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: config.get<string>('DB_HOST'),
  port: config.get<number>('DB_PORT'),
  username: config.get<string>('DB_USERNAME'),
  password: config.get<string>('DB_PASSWORD'),
  database: config.get<string>('DB_NAME'),
  // Load entities from both src and dist when running in dev or prod
  entities: [
    __dirname + '/../**/*.entity{.ts,.js}',
    __dirname + '/**/*.entity{.ts,.js}',
  ],
  // Also allow Nest to auto-register entities from forFeature()
  autoLoadEntities: true,
  synchronize: true,
});
