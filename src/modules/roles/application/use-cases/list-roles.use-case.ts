import { Inject, Injectable } from '@nestjs/common';
import type { IRoleRepository } from '../../domain/repositories/role.reporsitory';

@Injectable()
export class ListRolesUseCase {
  constructor(
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
  ) {}
  execute() {
    return this.roleRepository.findAll();
  }
}
