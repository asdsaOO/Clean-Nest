// modules/config/infrastructure/controllers/config.controller.ts

import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
// Asegúrate de importar tus Guardias de Auth y Permisos
import { JwtAuthGuard } from 'src/core/application/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/core/application/guards/permissions.guard';
import { RequirePermissions } from 'src/core/application/decorators/permissions.decorator';
// Use Cases
import { GetPasswordPolicyUseCase } from '../../application/use-cases/password-policy/get-password-policy.use-case';
import { UpdatePasswordPolicyUseCase } from '../../application/use-cases/password-policy/update-password-policy.use-case';
// DTO
import { UpdatePasswordPolicyDto } from '../../application/dtos/password-policy/update-password-policy.dto';
import { Audit } from 'src/core/application/decorators/audit.decorator';

@ApiTags('Password Policy')
@Controller('config/password-policy')
// Requiere autenticación y permisos para gestionar configuraciones
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class SystemConfigController {
  constructor(
    private readonly getPolicyUseCase: GetPasswordPolicyUseCase,
    private readonly updatePolicyUseCase: UpdatePasswordPolicyUseCase,
  ) {}

  @Get('password-policy')
  // Requiere un permiso específico para leer la configuración
  @RequirePermissions('ver_configuracion_politica_contraseñas')
  async getPasswordPolicy() {
    return this.getPolicyUseCase.execute();
  }

  @Patch('password-policy')
  // Requiere un permiso específico para editar la configuración
  @RequirePermissions('editar_configuracion_politica_contraseñas')
  @Audit('Actualizar Política de Contraseñas')
  async updatePasswordPolicy(@Body() dto: UpdatePasswordPolicyDto) {
    await this.updatePolicyUseCase.execute(dto);
    // Retorna la política actualizada para confirmación
    return this.getPolicyUseCase.execute();
  }
}
