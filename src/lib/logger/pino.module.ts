import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { randomUUID } from 'node:crypto';
import type { SerializedRequest, SerializedResponse } from 'pino';

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        transport: {
          target: 'pino-pretty',
        },
        genReqId: (req, res) => {
          const reqId =
            typeof req.headers['x-forwarded-for'] === 'string'
              ? req.headers['x-forwarded-for']
              : randomUUID();
          res.setHeader('x-request-id', reqId);
          return reqId;
        },
        serializers: {
          req(req: SerializedRequest) {
            return {
              id: req.id,
              method: req.method.toUpperCase(),
              url: req.url,
            };
          },
          res(res: SerializedResponse) {
            return { statusCode: res.statusCode, headers: res.headers };
          },
        },
      },
    }),
  ],
})
export class PinoModule {}
