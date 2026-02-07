import { FindOptionsWhere } from 'typeorm';

export enum DeleteMethod {
  REMOVE = 'remove',
  DELETE = 'delete',
}

export class DeleteDto<T> {
  where: FindOptionsWhere<T>;
  method?: DeleteMethod = DeleteMethod.DELETE;
}
