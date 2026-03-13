import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import type { IRoleRepository } from '../../domain/repositories/role.reporsitory';
import { RoleEntity } from '../../domain/entities/role.entity';

@Injectable()
export class AssignPermissionsToRoleUseCase {
  constructor(
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
  ) {}

  async execute(
    roleId: number,
    permissionCodes: string[],
  ): Promise<RoleEntity> {
    const role = await this.roleRepository.findById(roleId);
    if (!role) {
      throw new NotFoundException(`Rol con ID ${roleId} no encontrado.`);
    }

    return this.roleRepository.setPermissions(roleId, permissionCodes);
  }
}
