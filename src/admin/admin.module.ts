import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminStrategy } from 'src/common/strategies/admin.strategy';
import { JWT } from 'src/config/jwt.config';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { User } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const secret = config.getOrThrow<string>(JWT.SECRET);
        const expiresIn = config.get<number>(JWT.EXPIRES_IN) || 1800;
        // console.log('AdminModule JWT_SECRET', secret);
        return {
          secret: secret,
          signOptions: {
            expiresIn: expiresIn,
          },
        };
      },
    }),
  ],
  controllers: [AdminController],
  providers: [AdminService, AdminStrategy],
})
export class AdminModule {}
