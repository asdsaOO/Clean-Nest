// modules/roles/application/dtos/assign-permissions.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class AssignPermissionsDto {
  @ApiProperty({
    example: ['crear_usuarios', 'ver_logs'],
    description: 'Lista de códigos de permisos a asignar al rol',
  })
  @IsArray()
  @IsString({ each: true })
  permissionCodes: string[];
}
