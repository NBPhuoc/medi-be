import { Injectable } from '@nestjs/common';
import * as fs from 'fs';

@Injectable()
export class UploadService {
  constructor() {}

  normalizeUploadPath(file: Express.Multer.File): string {
    return file.path
      .replace(/\\/g, '/') // \ -> /
      .replace(/^public\//, ''); // bỏ "public/"
  }

  deleteFile(filePath: string) {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
}
