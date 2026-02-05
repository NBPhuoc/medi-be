import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AdminStrategy } from 'src/common/strategies/admin.strategy';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      // nam mô a di đà phật ////////
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const secret = config.getOrThrow<string>('JWT_SECRET');
        const expiresIn = config.get<number>('JWT_EXPIRES_IN') || 1800;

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
