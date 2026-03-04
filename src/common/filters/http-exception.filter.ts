import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const status = exception.getStatus();
    const payload = exception.getResponse();

    let message = 'Unexpected error';
    let errors: any[] | undefined;

    if (typeof payload === 'string') {
      message = payload;
    } else if (typeof payload === 'object' && payload !== null) {
      message = payload['message'] ?? message;
      errors = payload['errors'];
    }

    res.status(status).json({
      status_code: status,
      success: false,
      message,
      ...(errors && { errors }),
    });
  }
}
