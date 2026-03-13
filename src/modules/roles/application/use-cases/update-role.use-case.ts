import { Inject, Injectable, NotFoundException } from '@nestjs/common';
// 🗑️ ELIMINADO: Request
import { UpdateRoleDto } from '../dtos/update-role.dto';
import type { IRoleRepository } from '../../domain/repositories/role.reporsitory';
// 🗑️ ELIMINADO: LogService
import { RoleEntity } from '../../domain/entities/role.entity';

@Injectable()
export class UpdateRoleUseCase {
  constructor(
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
    // 🗑️ ELIMINADO: private readonly logService: LogService,
  ) {}

  // 🗑️ ELIMINADO: req: Request, userId: number | null
  async execute(id: number, dto: UpdateRoleDto) {
    const { permissionCodes, ...roleData } = dto;
    let role: RoleEntity | null = null;

    // 1. Actualizar datos básicos si hay
    if (Object.keys(roleData).length > 0) {
      role = await this.roleRepository.update(id, roleData);
    } else {
      // Necesitamos el rol actual si solo vamos a actualizar permisos
      role = await this.roleRepository.findById(id);
    }

    if (!role) throw new NotFoundException(`Rol con ID ${id} no encontrado.`);

    // 2. Actualizar permisos si se envían
    if (permissionCodes !== undefined) {
      role = await this.roleRepository.setPermissions(id, permissionCodes);
    }

    // 🗑️ ELIMINADO: Log
    return role;
  }

  // 🗑️ ELIMINADO: req: Request, userId: number | null
  async toggleActive(id: number) {
    const role = await this.roleRepository.toggleActive(id);
    // 🗑️ ELIMINADO: Log
    return role;
  }
}
