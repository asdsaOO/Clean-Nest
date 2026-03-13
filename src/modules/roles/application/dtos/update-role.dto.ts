// modules/roles/dto/update-role.dto.ts

import { PartialType } from '@nestjs/mapped-types';
import { CreateRoleDto } from './create-role.dto';
// Importamos solo lo necesario para validar que CreateRoleDto exista, aunque no usemos sus decoradores aquí.

// Exportamos la clase
export class UpdateRoleDto extends PartialType(CreateRoleDto) {}
