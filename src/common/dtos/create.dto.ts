import { DeepPartial } from 'typeorm';

export class CreateDto<T> {
  data: DeepPartial<T>;
  file?: Express.Multer.File;
}
