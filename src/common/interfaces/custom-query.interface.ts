import type { Request } from 'express';
import { DeleteMethod } from '../dtos/delete.dto';
import { Between } from 'typeorm';

export interface CustomRequest extends Request {
  query: Record<string, any>;

  order?: Record<string, 'ASC' | 'DESC'>;

  search?: Record<string, any>;

  paginated: {
    skip: number;
    take: number | undefined;
  };

  getFilteredQuery(): Record<string, any>;

  getIdentifier(): string | undefined;

  getDeleteMethod(): DeleteMethod;
}

export const extendRequest = (req: Request, res: any, next: any) => {
  const customReq = req as unknown as CustomRequest;

  customReq.paginated = {
    skip: customReq.query.offset ? Number(customReq.query.offset) : 0,
    take: customReq.query.limit ? Number(customReq.query.limit) : undefined,
  };

  if (customReq.query.sort) {
    const order = customReq.query.order.split(',');
    customReq.order = customReq.query.sort
      .split(',')
      .map((key: string, index: number) => {
        const direction = order[index]?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
        return { [key]: direction };
      })
      .reduce(
        (acc: Record<string, 'ASC' | 'DESC'>, cur: Record<string, 'ASC' | 'DESC'>) => ({
          ...acc,
          ...cur,
        }),
        {},
      );
  }

  if (customReq.query.search) {
    const keyword = customReq.query.keyword || '';
    customReq.search = customReq.query.search
      .split(',')
      .map((key: string) => {
        return { [key]: keyword };
      })
      .reduce(
        (acc: Record<string, any>, cur: Record<string, any>) => ({
          ...acc,
          ...cur,
        }),
        {},
      );
  }

  customReq.getFilteredQuery = () => {
    const filteredQuery: Record<string, any> = {};

    if (customReq.query['createdAt.from'] && customReq.query['createdAt.to']) {
      filteredQuery['createdAt'] = Between(
        new Date(customReq.query['createdAt.from']),
        new Date(customReq.query['createdAt.to']),
      );
    }

    if (customReq.query['updatedAt.from'] && customReq.query['updatedAt.to']) {
      filteredQuery['updatedAt'] = Between(
        new Date(customReq.query['updatedAt.from']),
        new Date(customReq.query['updatedAt.to']),
      );
    }

    const ignoredKeys = [
      'offset',
      'limit',
      'order',
      'sort',
      'search',
      'keyword',
      'relations',
      'createdAt.from',
      'createdAt.to',
      'updatedAt.from',
      'updatedAt.to',
    ];

    for (const key in customReq.query) {
      if (
        customReq.query[key] !== undefined &&
        customReq.query[key] !== null &&
        !ignoredKeys.includes(key)
      ) {
        if (key.includes('.')) {
          const keys = key.split('.');
          let currentLevel = filteredQuery;
          for (let i = 0; i < keys.length; i++) {
            const k = keys[i];
            if (i === keys.length - 1) {
              currentLevel[k] = customReq.query[key];
            } else {
              currentLevel[k] = currentLevel[k] || {};
              currentLevel = currentLevel[k];
            }
          }
          continue;
        }

        filteredQuery[key] = customReq.query[key];
      }
    }
    return filteredQuery;
  };

  customReq.getIdentifier = () => {
    const identifier = (customReq.headers['x-device-id'] as string) || undefined;
    return identifier;
  };

  customReq.getDeleteMethod = () => {
    return customReq.query['method'] as DeleteMethod;
  };
  next();
};
