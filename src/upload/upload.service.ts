// src/upload/upload.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class UploadService {
  toPublicUrl(filePath: string) {
    // filePath: "public/uploads/abc.png"
    // public URL: "/uploads/abc.png" nếu bạn serve static public/
    return filePath.replace(/^public/, '');
  }

  mapFile(file: Express.Multer.File) {
    return {
      originalName: file.originalname,
      fileName: file.filename,
      mimeType: file.mimetype,
      size: file.size,
      path: file.path.replace(/\\/g, '/'),
      url: this.toPublicUrl(file.path.replace(/\\/g, '/')),
    };
  }
}
