// role.module.ts

import { Global, Module } from '@nestjs/common';

import { RoleController } from './infrastructure/controllers/role.controller';
import { RolePrismaRepository } from './infrastructure/repositories/role.prisma.repository';

import { CreateRoleUseCase } from './application/use-cases/create-role.use-case';
import { UpdateRoleUseCase } from './application/use-cases/update-role.use-case';
import { DeleteRoleUseCase } from './application/use-cases/delete-role.use-case';
import { GetRoleUseCase } from './application/use-cases/get-role.use-case';
import { ListRolesUseCase } from './application/use-cases/list-roles.use-case';
import { GetPermissionsTreeUseCase } from './application/use-cases/get-permissions-tree.use-case';
import { ToggleRoleActiveUseCase } from './application/use-cases/toggle-active.use-case';
import { AssignPermissionsToRoleUseCase } from './application/use-cases/assign-permissions-to-role.use-case';

@Global()
@Module({
  controllers: [RoleController],
  providers: [
    {
      provide: 'IRoleRepository',
      useClass: RolePrismaRepository,
    },
    CreateRoleUseCase,
    UpdateRoleUseCase,
    DeleteRoleUseCase,
    GetRoleUseCase,
    ListRolesUseCase,
    GetPermissionsTreeUseCase,
    ToggleRoleActiveUseCase,
    AssignPermissionsToRoleUseCase,
  ],
  exports: ['IRoleRepository'],
})
export class RoleModule {}
