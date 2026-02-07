import { UseInterceptors, applyDecorators } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerConfig } from './upload.config';

export interface FileValidationOptions {
  maxSize?: number; // in bytes
  allowedMimes?: string[];
  allowedExtensions?: string[];
}

export function UseUpload(
  fieldName = 'file',
  destination = './public/uploads',
  validationOptions?: FileValidationOptions,
) {
  return applyDecorators(
    UseInterceptors(
      FileInterceptor(fieldName, multerConfig(destination, validationOptions)),
    ),
  );
}
