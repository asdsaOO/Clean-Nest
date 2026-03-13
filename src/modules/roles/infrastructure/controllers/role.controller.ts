import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
  Delete,
  Patch,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';

import { CreateRoleDto } from '../../application/dtos/create-role.dto';
import { UpdateRoleDto } from '../../application/dtos/update-role.dto';
import { JwtAuthGuard } from 'src/core/application/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/core/application/guards/permissions.guard';
import { RequirePermissions } from 'src/core/application/decorators/permissions.decorator';

// Use Cases Imports
import { CreateRoleUseCase } from '../../application/use-cases/create-role.use-case';
import { UpdateRoleUseCase } from '../../application/use-cases/update-role.use-case';
import { DeleteRoleUseCase } from '../../application/use-cases/delete-role.use-case';
import { GetRoleUseCase } from '../../application/use-cases/get-role.use-case';
import { ListRolesUseCase } from '../../application/use-cases/list-roles.use-case';
import { GetPermissionsTreeUseCase } from '../../application/use-cases/get-permissions-tree.use-case';
import { Audit } from 'src/core/application/decorators/audit.decorator';
import { AssignPermissionsDto } from '../../application/dtos/assign-permissions.dto';
import { AssignPermissionsToRoleUseCase } from '../../application/use-cases/assign-permissions-to-role.use-case';

@ApiTags('Roles')
@Controller('roles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class RoleController {
  constructor(
    private readonly createRoleUseCase: CreateRoleUseCase,
    private readonly updateRoleUseCase: UpdateRoleUseCase,
    private readonly deleteRoleUseCase: DeleteRoleUseCase,
    private readonly getRoleUseCase: GetRoleUseCase,
    private readonly listRolesUseCase: ListRolesUseCase,
    private readonly getPermissionsTreeUseCase: GetPermissionsTreeUseCase,
    private readonly assignPermissionsToRoleUseCase: AssignPermissionsToRoleUseCase,
  ) {}

  @Get('permissions/tree')
  @RequirePermissions('ver_arbol_permisos')
  @Audit('Listar Arbol de Permisos')
  findAllPermissionsTree() {
    return this.getPermissionsTreeUseCase.execute();
  }

  @Get()
  @RequirePermissions('ver_roles')
  @Audit('Listar Roles')
  findAll() {
    return this.listRolesUseCase.execute();
  }

  @Get(':id')
  @RequirePermissions('ver_roles')
  @Audit('Listar rol por ID')
  findOne(@Param('id') id: string) {
    return this.getRoleUseCase.execute(+id);
  }

  @Post()
  @RequirePermissions('crear_roles')
  @Audit('Creación de Rol') //
  async create(@Body() createRoleDto: CreateRoleDto) {
    // 🗑️ Eliminamos req y userId
    return this.createRoleUseCase.execute(createRoleDto);
  }

  @Patch(':id')
  @RequirePermissions('editar_roles')
  @Audit('Actualización de Rol') //
  async update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto) {
    // 🗑️ Eliminamos req y userId
    return this.updateRoleUseCase.execute(+id, updateRoleDto);
  }

  @Post(':id/toggle')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('editar_roles')
  @Audit('Cambio de estado Activo/Inactivo de Rol')
  async toggleActive(@Param('id') id: string) {
    // 🗑️ Eliminamos req y userId
    return this.updateRoleUseCase.toggleActive(+id);
  }

  @Delete(':id')
  @RequirePermissions('eliminar_roles')
  @Audit('Eliminación de Rol')
  async remove(@Param('id') id: string) {
    // 🗑️ Eliminamos req y userId
    return this.deleteRoleUseCase.execute(+id);
  }

  @Patch(':id/permissions')
  @RequirePermissions('asignar_permisos_roles')
  @Audit('Asignación de Permisos a Rol')
  async assignPermissions(
    @Param('id') id: string,
    @Body() dto: AssignPermissionsDto,
  ) {
    return this.assignPermissionsToRoleUseCase.execute(
      +id,
      dto.permissionCodes,
    );
  }
}
