import { Inject, Injectable } from '@nestjs/common';
import type { IPermissionRepository } from '../../../../core/domain/repositories/permission.repository';

@Injectable()
export class GetPermissionsTreeUseCase {
  constructor(
    @Inject('IPermissionRepository')
    private readonly permissionRepository: IPermissionRepository,
  ) {}
  execute() {
    return this.permissionRepository.findTree();
  }
}
