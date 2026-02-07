import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { BaseService } from 'src/common/base/base-service';
import { JwtDto } from 'src/common/dtos/jwt.dto';
import { Repository } from 'typeorm';
import { CreateAdminDto } from './dto/create-admin.dto';
import { SignInDto } from './dto/signin.dto';
import { User } from './entities/user.entity';

@Injectable()
export class AdminService extends BaseService<User> {
  constructor(
    @InjectRepository(User)
    private readonly adminRepository: Repository<User>,
    private jwtService: JwtService,
  ) {
    super(AdminService.name, adminRepository);
  }

  private generateJwtToken(user: User): string {
    const payload: JwtDto = {
      userId: user.id + '',
      sub: user.email,
      role: user.role,
    };
    return this.jwtService.sign(payload);
  }

  async signin(dto: SignInDto): Promise<string> {
    const user = await this.adminRepository.findOne({
      where: { email: dto.email },
    });
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.generateJwtToken(user);
  }

  async signup(dto: CreateAdminDto): Promise<string> {
    const user = await this.create({ data: dto });
    return this.generateJwtToken(user);
  }
}
