import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import { validate } from './config/env.validation';
import { AppController } from './app.controller';
import { AppService } from './app.service';

const isTestEnv = process.env.NODE_ENV === 'test';

const imports = [
  ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: ['.env'],
    load: [appConfig, databaseConfig],
    validate,
  }),
  ...(!isTestEnv
    ? [
        TypeOrmModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => ({
            type: 'postgres',
            host: configService.getOrThrow<string>('database.host'),
            port: configService.getOrThrow<number>('database.port'),
            username: configService.getOrThrow<string>('database.username'),
            password: configService.getOrThrow<string>('database.password'),
            database: configService.getOrThrow<string>('database.name'),
            synchronize: configService.get<boolean>('database.synchronize'),
            logging: configService.get<boolean>('database.logging'),
            autoLoadEntities: true,
          }),
        }),
      ]
    : []),
];

@Module({
  imports,
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
