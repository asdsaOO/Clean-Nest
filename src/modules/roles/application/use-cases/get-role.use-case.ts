import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IRoleRepository } from '../../domain/repositories/role.reporsitory';

@Injectable()
export class GetRoleUseCase {
  constructor(
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
  ) {}
  async execute(id: number) {
    const role = await this.roleRepository.findById(id);
    if (!role) throw new NotFoundException(`Rol ${id} no encontrado`);
    return role;
  }
}
