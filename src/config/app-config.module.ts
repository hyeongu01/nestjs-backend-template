import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppConfig } from '@/config/namespace/app.config';
import { validate } from '@/config/env-validate';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [AppConfig],
      validate,
    }),
  ],
})
export class AppConfigModule {}
