// modules/roles/dto/create-role.dto.ts

import { ApiProperty } from '@nestjs/swagger'; // ✨ Importar
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsArray,
  ArrayMinSize,
} from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({
    example: 'Administrador de Sistema',
    description: 'Nombre único del rol.',
  }) // ✨ Agregado
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Tiene acceso total al sistema.',
    description: 'Descripción detallada del rol.',
    required: false,
  }) // ✨ Agregado
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: true,
    description: 'Indica si el rol está activo.',
    required: false,
    type: Boolean,
  }) // ✨ Agregado
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiProperty({
    example: ['crear_usuarios', 'ver_logs'],
    description: 'Lista de códigos de permisos a asignar al rol.',
    required: false,
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  permissionCodes?: string[];
}
