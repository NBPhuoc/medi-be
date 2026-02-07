import { HttpException, HttpStatus, Logger } from '@nestjs/common';
import { FindOptionsWhere, ILike, ObjectLiteral, Repository } from 'typeorm';
import { CreateDto } from '../dtos/create.dto';
import { DeleteDto, DeleteMethod } from '../dtos/delete.dto';
import { FindManyDto } from '../dtos/find-many.dto';
import { FindOneDto } from '../dtos/find-one.dto';
import { UpdateDto } from '../dtos/update.dto';

export abstract class BaseService<T extends ObjectLiteral> {
  protected logger: Logger;
  protected nameEnity: string;

  constructor(
    protected serviceName: string,
    protected repository: Repository<T>,
  ) {
    this.logger = new Logger(serviceName);
    this.nameEnity = this.serviceName.replace('Service', '');
  }

  protected throwErrorNotFound(requestId?: string): never {
    this.logger.warn(`${this.nameEnity} not found`, undefined, requestId);
    throw new HttpException(
      {
        code: `${this.nameEnity.toUpperCase()}_NOT_FOUND`,
        message: `${this.nameEnity} not found`,
      },
      HttpStatus.NOT_FOUND,
    );
  }

  protected throwError(
    action: string,
    error: unknown,
    requestId?: string,
  ): never {
    if (error instanceof HttpException) throw error;
    this.logger.error(
      `[${action}]`,
      error instanceof Error ? error.stack : undefined,
      requestId,
    );
    throw new HttpException(
      {
        code: `ERROR_${action}_${this.nameEnity.toUpperCase()}`,
        message: 'Internal server error',
      },
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }

  async create({ data }: CreateDto<T>, requestId?: string) {
    try {
      const newData = this.repository.create(data);
      return await this.repository.save(newData);
    } catch (error) {
      this.throwError('CREATE', error, requestId);
    }
  }

  async findAll(
    {
      where,
      relations,
      skip = 0,
      take = undefined,
      order,
      search = {},
      select,
    }: FindManyDto<T>,
    requestId?: string,
  ) {
    try {
      if (take === 1)
        return this.repository.findOne({ where, relations, select });
      let whereConditions = [] as FindOptionsWhere<T>[];

      if (Object.keys(search).length > 0) {
        Object.keys(search).forEach((key) => {
          whereConditions.push({
            ...where,
            [key]: ILike(`%${search[key]}%`),
          } as FindOptionsWhere<T>);
        });
      } else {
        whereConditions.push(where || ({} as FindOptionsWhere<T>));
      }

      const [items, total] = await this.repository.findAndCount({
        where: whereConditions,
        relations,
        skip,
        take,
        order: !order ? ({ id: 'ASC' } as any) : order,
      });
      return {
        page: take ? Math.floor((skip || 0) / take) + 1 : 1,
        totalPages: take ? Math.ceil(total / take) : 1,
        pageSize: take || total,
        totalItems: total,
        items,
      };
    } catch (error) {
      this.throwError('RETRIEVE', error, requestId);
    }
  }

  async findOne(
    { where, relations, select }: FindOneDto<T>,
    requestId?: string,
  ) {
    try {
      const result = await this.repository.findOne({
        where,
        relations,
        select,
      });
      if (!result) this.throwErrorNotFound(requestId);
      return result;
    } catch (error) {
      this.throwError('RETRIEVE', error, requestId);
    }
  }

  async update(
    { where, data, relations, select }: UpdateDto<T>,
    requestId?: string,
  ) {
    try {
      let entity = await this.repository.findOne({ where, relations, select });
      if (!entity) {
        this.throwErrorNotFound(requestId);
      }
      entity = this.repository.merge(entity, data);
      return await this.repository.save(entity);
    } catch (error) {
      this.throwError('UPDATE', error, requestId);
    }
  }

  async remove(
    { where, method = DeleteMethod.DELETE }: DeleteDto<T>,
    requestId?: string,
  ) {
    try {
      const entity = await this.repository.findOne({ where });
      if (!entity) {
        this.throwErrorNotFound(requestId);
      }
      if (method == DeleteMethod.DELETE)
        return await this.repository.delete(where);
      return await this.repository.remove(entity);
    } catch (error) {
      this.throwError('DELETE', error, requestId);
    }
  }
}
