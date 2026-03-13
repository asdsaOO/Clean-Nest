// modules/auth/dto/login.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Ingrese un email válido (email)' })
  @IsNotEmpty({ message: 'El dato es requerido (email)' })
  @ApiProperty({ type: String, default: 'admin@mail.com' })
  email: string;

  @IsString({ message: 'Ingrese una cadena de texto (password)' })
  @IsNotEmpty({ message: 'El dato es requerido (password)' })
  @ApiProperty({ type: String, default: 'superpassword' })
  password: string;
}
