import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { ZodError, ZodTypeAny } from 'zod';

/**
 * Contract for Zod DTO class
 */
type ZodSchemaHolder = {
  schema: ZodTypeAny;
};

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    const schema = this.extractSchema(metadata.metatype);
    if (!schema) return value;

    const result = schema.safeParse(value);

    if (!result.success) {
      throw new BadRequestException({
        message: 'Validation failed',
        errors: this.formatErrors(result.error),
      });
    }

    return result.data;
  }

  /**
   * Runtime-safe schema extraction
   */
  private extractSchema(metatype?: unknown): ZodTypeAny | null {
    if (!metatype || typeof metatype !== 'function') {
      return null;
    }

    // IMPORTANT: runtime check, not type assertion
    if ('schema' in metatype) {
      const schema = (metatype as unknown as ZodSchemaHolder).schema;
      if (schema && typeof schema.safeParse === 'function') {
        return schema;
      }
    }

    return null;
  }

  private formatErrors(error: ZodError) {
    return error.errors.map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));
  }
}
