import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TrackingMiddleware implements NestMiddleware {
  private readonly logger = new Logger(TrackingMiddleware.name);

  constructor() {}

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, body } = req;

    const xForwardedFor = (req.headers['x-forwarded-for'] as string) || '';
    let ip = xForwardedFor.split(',')[0].trim() || req.socket.remoteAddress;
    ip = ip?.replace(/^::ffff:/, '') || 'unknown';

    const userAgent = req.headers['user-agent'];

    const requestId = (req.headers['x-request-id'] as string) || uuidv4();

    // req.requestId = requestId;
    res.locals.requestId = requestId;
    res.setHeader('X-Request-Id', requestId);

    const trackingBody = { ...body };
    if (trackingBody.password) {
      trackingBody.password = '******';
    }

    this.logger.verbose(
      `[${requestId}] [${method}] [${originalUrl}] - [IP: ${ip}] - User-Agent: ${userAgent} - Body: ${JSON.stringify(trackingBody)}`,
    );
    next();
  }
}
