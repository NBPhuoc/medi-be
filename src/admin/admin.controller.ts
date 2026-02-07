import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AdminAuthGuard } from 'src/common/guards/admin.guard';
import type { CustomRequest } from 'src/common/interfaces/custom-query.interface';
import { AdminService } from './admin.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { SignInDto } from './dto/signin.dto';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('signup')
  async create(@Body() dto: CreateAdminDto, @Req() req: CustomRequest) {
    return await this.adminService.signup(dto);
  }

  @Post('signin')
  async signin(@Body() dto: SignInDto, @Req() req: CustomRequest) {
    return await this.adminService.signin(dto);
  }

  @UseGuards(AdminAuthGuard)
  @Get()
  findAll(@Request() req) {
    return { aaa: 'bbb' };
  }
}
