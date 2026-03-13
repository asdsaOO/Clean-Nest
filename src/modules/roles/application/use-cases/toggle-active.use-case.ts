import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import type { IRoleRepository } from '../../domain/repositories/role.reporsitory';

@Injectable()
export class ToggleRoleActiveUseCase {
  constructor(
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
  ) {}

  async execute(roleId: number) {
    const role = await this.roleRepository.findById(roleId);

    if (!role) {
      throw new NotFoundException(`Rol con ID ${roleId} no encontrado.`);
    }

    if (
      role.code === 'super_admin' ||
      role.name.toLowerCase() === 'super administrador'
    ) {
      throw new BadRequestException(
        'El rol Super Administrador no puede desactivarse.',
      );
    }

    if (role.isActive) {
      const inUse = await this.roleRepository.isRoleInUse(roleId);
      if (inUse) {
        throw new BadRequestException(
          'No puedes desactivar este rol porque está asignado a uno o más usuarios.',
        );
      }
    }

    return this.roleRepository.toggleActive(roleId);
  }
}
