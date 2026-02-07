import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class SignInDto {
  @ApiProperty({ example: 'superadmin@email.com', description: 'Username' })
  @IsEmail()
  @MinLength(5)
  @MaxLength(50)
  email: string;

  @ApiProperty({ example: 'SuperP@ssw0rd#', description: 'Password' })
  @IsString()
  @MinLength(8)
  @MaxLength(50)
  password: string;
}
