import { BadRequestException } from '@nestjs/common';
import * as fs from 'fs';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { FileValidationOptions } from './upload.interceptor';

export const ensureUploadPath = (uploadPath: string) => {
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }
};

export function multerConfig(
  destination: string,
  validationOptions?: FileValidationOptions,
) {
  ensureUploadPath(destination);

  return {
    storage: diskStorage({
      destination: destination,
      filename: (req, file, cb) => {
        const ext = extname(file.originalname);
        const id = uuidv4();
        const finalName = id + ext;
        cb(null, finalName);
      },
    }),
    fileFilter: (req, file, cb) => {
      validateFile(file, validationOptions, cb);
    },
    limits: {
      fileSize: validationOptions?.maxSize || 10 * 1024 * 1024, // 10MB default
    },
  };
}

function validateFile(file: any, options?: FileValidationOptions, cb?: any) {
  if (!file) return cb(new BadRequestException('No file provided'));

  // Validate MIME type
  if (options?.allowedMimes && !options.allowedMimes.includes(file.mimetype)) {
    return cb(
      new BadRequestException(
        `Invalid file type. Allowed: ${options.allowedMimes.join(', ')}`,
      ),
    );
  }

  // Validate extension
  if (options?.allowedExtensions) {
    const ext = getExtension(file.originalname).substring(1);
    if (!options.allowedExtensions.includes(ext)) {
      return cb(
        new BadRequestException(
          `Invalid extension. Allowed: ${options.allowedExtensions.join(', ')}`,
        ),
      );
    }
  }

  cb(null, true);
}

function getExtension(filename: string): string {
  return filename.substring(filename.lastIndexOf('.')) || '';
}
