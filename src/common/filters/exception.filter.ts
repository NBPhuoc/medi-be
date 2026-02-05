import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const error =
      exception instanceof HttpException
        ? exception.getResponse()
        : ({
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Internal server error',
          } as any);

    const message =
      error?.message || error?.code?.toString().replaceAll('_', ' ');

    response.status(status).json({
      success: false,
      data: null,
      error: { code: error?.code, message },
      meta: {
        timestamp: new Date().toISOString(),
        path: request.url,
      },
    });
  }
}
