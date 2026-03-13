// modules/users/dto/update-user.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// Hacemos todos los campos opcionales para la actualización
export class UpdateUserDto extends PartialType(CreateUserDto) {
  // Aseguramos que la contraseña se pueda actualizar, pero que no sea obligatoria
}
