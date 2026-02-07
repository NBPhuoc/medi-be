import { DeepPartial, FindOptionsSelect, FindOptionsWhere } from 'typeorm';

export class UpdateDto<T> {
  where: FindOptionsWhere<T>;
  data: DeepPartial<T>;
  relations?: string[];
  file?: Express.Multer.File;
  select?: FindOptionsSelect<T>;
}
