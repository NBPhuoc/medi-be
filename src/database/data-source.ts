import { config } from 'dotenv';
import { DB } from 'src/config/db.config';
import { DataSource, DataSourceOptions } from 'typeorm';

config({
  path: `.env.${process.env.NODE_ENV || 'development'}`,
});

export const TypeORMoptions: DataSourceOptions = {
  type: 'mysql',
  url: DB.URL,
  // host: process.env.DB_HOST,
  // port: Number(process.env.DB_PORT) || 5432,
  // username: process.env.DB_USERNAME,
  // password: process.env.DB_PASSWORD,
  // database: process.env.DB_NAME,

  // entities: [__dirname + '/../modules/**/*.entity{.ts,.js}'],
  // entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  entities: ['src/**/entities/*.entity{.ts,.js}'],
  // subscribers: [__dirname + '/subscribers/**/*.subscriber{.ts,.js}'],

  synchronize: true,
  logging: false,
};

export const AppDataSource = new DataSource(TypeORMoptions);
