import { INestApplication, MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminModule } from './admin/admin.module';
import { AppService } from './app.service';
import { TrackingMiddleware } from './common/middleware/tracking.middleware';
import { DB } from './config/db.config';
import { FaqModule } from './faq/faq.module';
import { FooterModule } from './footer/footer.module';
import { MediaModule } from './media/media.module';
import { MenuModule } from './menu/menu.module';
import { PageModule } from './page/page.module';
import { ProductModule } from './product/product.module';
import { SectionModule } from './section/section.module';
import { SettingModule } from './setting/setting.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          type: 'mysql',
          url: configService.get<string>(DB.URL),
          entities: [__dirname + '/**/entities/*.{ts,js}'],
          // autoLoadEntities: true,
          synchronize: process.env.NODE_ENV === 'development',
          // subscribers: [
          //   __dirname + '/database/subscribers/**/*.subscriber{.ts,.js}',
          // ],
        };
      },
    }),
    AdminModule,
    FaqModule,
    PageModule,
    SectionModule,
    MediaModule,
    MenuModule,
    FooterModule,
    SettingModule,
    ProductModule,
    UploadModule,
  ],
  // controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  static port: number | string;

  constructor(configService: ConfigService) {
    AppModule.port = configService.get<string>('PORT') || 8080;
  }

  static getBaseUrl(app: INestApplication): string {
    let baseUrl = app.getHttpServer().address().address;
    if (baseUrl == '0.0.0.0' || baseUrl == '::' || baseUrl == '::1') {
      baseUrl = 'localhost';
    }
    return baseUrl;
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TrackingMiddleware).forRoutes('{*splat}');
  }
}
