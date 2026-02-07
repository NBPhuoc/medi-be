import { DeepPartial, FindOptionsSelect, FindOptionsWhere } from 'typeorm';

export class FindOneDto<T> {
  where?: FindOptionsWhere<T>;
  relations?: string[];
  select?: FindOptionsSelect<T>;
}
