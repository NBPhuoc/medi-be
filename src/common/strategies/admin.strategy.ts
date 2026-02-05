import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AdminService } from 'src/admin/admin.service';
import { JwtDto } from '../dtos/jwt.dto';

@Injectable()
export class AdminStrategy extends PassportStrategy(Strategy, 'admin') {
  public constructor(private readonly admin: AdminService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET!,
    });
  }

  async validate(payload: JwtDto): Promise<any> {
    // todo
    return payload;
  }

  // authenticate(req: any, options?: any): void {
  //   console.log('AdminStrategy authenticate', req.user);
  //   super.authenticate(req, options);
  // }
}
