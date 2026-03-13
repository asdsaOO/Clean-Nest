// modules/users/application/dtos/reset-password.dto.ts

import { IsString, IsNotEmpty } from 'class-validator';

export class ResetPasswordDto {
  @IsString({ message: 'La nueva contraseña debe ser un texto.' })
  @IsNotEmpty({ message: 'La nueva contraseña es requerida.' })
  newPassword: string;
}
