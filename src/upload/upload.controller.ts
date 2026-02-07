// src/upload/upload.controller.ts
import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
} from '@nestjs/common';
import { UseUpload } from './upload.interceptor';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('')
  @UseUpload('file', './public/uploads', {
    allowedExtensions: ['png', 'jpg', 'gif'],
  })
  async uploadSingle(@UploadedFile() file?: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    const res = this.uploadService.normalizeUploadPath(file);
    return { success: true, file: res };
  }
}
