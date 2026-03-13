// modules/users/application/dtos/change-password.dto.ts

import { IsString, IsNotEmpty } from 'class-validator';

export class ChangePasswordDto {
  @IsString({ message: 'La contraseña actual debe ser un texto.' })
  @IsNotEmpty({ message: 'La contraseña actual es requerida.' })
  currentPassword: string;

  @IsString({ message: 'La nueva contraseña debe ser un texto.' })
  @IsNotEmpty({ message: 'La nueva contraseña es requerida.' })
  newPassword: string;
}
