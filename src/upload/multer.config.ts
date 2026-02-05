import { BadRequestException } from '@nestjs/common';
import { diskStorage } from 'multer';
import * as path from 'path';
import * as fs from 'fs';

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'public/uploads';

// đảm bảo folder tồn tại
export function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

export function filenameFactory(originalname: string) {
  const ext = path.extname(originalname);
  const name = path
    .basename(originalname, ext)
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9-_]/g, '')
    .toLowerCase();

  // ví dụ: avatar-1700000000000-123456.png
  const uniq = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
  return `${name || 'file'}-${uniq}${ext}`;
}

export const multerDiskConfig = {
  storage: diskStorage({
    destination: (req, file, cb) => {
      ensureUploadDir();
      cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
      cb(null, filenameFactory(file.originalname));
    },
  }),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req: any, file: Express.Multer.File, cb: any) => {
    // allowlist mime type (tuỳ nhu cầu)
    const allowed = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'application/pdf',
    ];

    if (!allowed.includes(file.mimetype)) {
      return cb(
        new BadRequestException(
          `File type not allowed: ${file.mimetype}. Allowed: ${allowed.join(', ')}`,
        ),
        false,
      );
    }
    cb(null, true);
  },
};
