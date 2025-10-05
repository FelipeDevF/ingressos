import { plainToInstance, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsString,
  validateSync,
} from 'class-validator';

export enum NodeEnvironment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

class EnvironmentVariables {
  @IsEnum(NodeEnvironment)
  NODE_ENV: NodeEnvironment = NodeEnvironment.Development;

  @IsString()
  APP_NAME = 'Ingressos API';

  @Type(() => Number)
  @IsNumber()
  APP_PORT = 3000;

  @IsString()
  APP_GLOBAL_PREFIX = 'api';

  @Type(() => Boolean)
  @IsBoolean()
  APP_SWAGGER = true;

  @IsString()
  DB_HOST = 'localhost';

  @Type(() => Number)
  @IsNumber()
  DB_PORT = 5432;

  @IsString()
  DB_USERNAME = 'postgres';

  @IsString()
  DB_PASSWORD = 'postgres';

  @IsString()
  DB_DATABASE = 'ingressos';

  @Type(() => Boolean)
  @IsBoolean()
  DB_SYNCHRONIZE = false;

  @Type(() => Boolean)
  @IsBoolean()
  DB_LOGGING = false;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
    forbidUnknownValues: true,
  });

  if (errors.length > 0) {
    const errorMessages = errors
      .map((error) => Object.values(error.constraints ?? {}))
      .flat();
    throw new Error(`Environment validation failed: ${errorMessages.join(', ')}`);
  }

  return validatedConfig;
}
