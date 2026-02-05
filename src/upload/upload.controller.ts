// src/upload/upload.controller.ts
import {
  Controller,
  Post,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { multerDiskConfig } from './multer.config';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  // POST /upload/single (form-data field name: file)
  @Post('single')
  @UseInterceptors(FileInterceptor('file', multerDiskConfig))
  uploadSingle(@UploadedFile() file: Express.Multer.File) {
    return {
      ok: true,
      file: this.uploadService.mapFile(file),
    };
  }

  // POST /upload/multiple (form-data field name: files)
  @Post('multiple')
  @UseInterceptors(FilesInterceptor('files', 10, multerDiskConfig))
  uploadMultiple(@UploadedFiles() files: Express.Multer.File[]) {
    return {
      ok: true,
      files: files.map((f) => this.uploadService.mapFile(f)),
    };
  }
}
