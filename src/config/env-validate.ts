import { IsInt, IsOptional, Max, Min, validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';

class EnvValidate {
  // --- App Config ---
  @IsInt()
  @IsOptional()
  @Min(0)
  @Max(65_535)
  PORT?: number;
}

export const validate = (config: Record<string, unknown>) => {
  const validationConfig = plainToInstance(EnvValidate, config, {
    enableImplicitConversion: true,
  });
  const error = validateSync(validationConfig, {
    skipMissingProperties: false,
  });
  if (error.length > 0) {
    throw Error(`Environment validation failed: ${error.toString()}`);
  }
  return validationConfig;
};
