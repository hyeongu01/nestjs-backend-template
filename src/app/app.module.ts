import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppConfigModule } from '@/config/app-config.module';
import { PinoModule } from '@/lib/logger/pino.module';

@Module({
  imports: [AppConfigModule, PinoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
