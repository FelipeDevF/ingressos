import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginUserDto {
  @ApiProperty({ example: 'usuario@empresa.com' })
  @IsEmail()
  @MaxLength(150)
  email: string;

  @ApiProperty({ example: 'SenhaF0rte!' })
  @IsString()
  @MinLength(8)
  @MaxLength(255)
  senha: string;
}
