import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { CreateRoleDto } from '../dtos/create-role.dto';
import type { IRoleRepository } from '../../domain/repositories/role.reporsitory';

@Injectable()
export class CreateRoleUseCase {
  constructor(
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
  ) {}

  async execute(dto: CreateRoleDto) {
    const { permissionCodes, ...roleData } = dto;

    // 0. Validar que no exista un rol con el mismo nombre (unicidad)
    const existingRoles = await this.roleRepository.findAll();
    if (
      existingRoles.some(
        (r) => r.name.toLowerCase() === roleData.name.toLowerCase(),
      )
    ) {
      throw new BadRequestException(
        `Ya existe un rol con el nombre '${roleData.name}'.`,
      );
    }

    // 1. Crear Rol
    const role = await this.roleRepository.create(roleData);

    // 2. Asignar Permisos (si existen)
    let resultRole = role;
    if (permissionCodes && permissionCodes.length > 0) {
      resultRole = await this.roleRepository.setPermissions(
        role.id,
        permissionCodes,
      );
    }

    return resultRole;
  }
}
