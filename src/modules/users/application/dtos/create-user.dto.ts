// modules/users/dto/create-user.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  IsOptional,
  IsNumber,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'admin@mail.com',
    description: 'Correo electrónico único del usuario.',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: 'superpassword',
    description: 'Contraseña.',
  })
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({ example: 'cesa', description: 'Nombre de usuario único.' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({
    example: 'Admin',
    description: 'Nombre completo del usuario.',
    required: false,
  })
  @IsString()
  @IsOptional()
  fullName?: string;

  @IsString()
  @IsOptional()
  avatar?: string;

  @ApiProperty({
    example: 3,
    description: 'ID del rol a asignar.',
    required: false,
    type: Number,
  })
  @IsNumber()
  @IsOptional()
  roleId?: number;
}
