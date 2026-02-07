import { FindOptionsOrder, FindOptionsSelect, FindOptionsWhere } from 'typeorm';

export class FindManyDto<T> {
  where?: FindOptionsWhere<T>;
  relations?: string[];
  take?: number;
  skip?: number;
  order?: FindOptionsOrder<T>;
  search?: FindOptionsWhere<T>;
  select?: FindOptionsSelect<T>;
}
