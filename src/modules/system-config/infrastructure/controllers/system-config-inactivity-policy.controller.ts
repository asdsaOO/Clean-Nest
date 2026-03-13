// modules/system-config/infrastructure/controllers/inactivity-policy.controller.ts

import { Controller, Patch, Body, UseGuards, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/core/application/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/core/application/guards/permissions.guard';
import { RequirePermissions } from 'src/core/application/decorators/permissions.decorator';

import { GetInactivityTimeoutUseCase } from '../../application/use-cases/inactivity-policy/get-inactivity-timeout.use-case';
import { UpdateInactivityTimeoutUseCase } from '../../application/use-cases/inactivity-policy/update-inactivity-timeout.use-case';
import { UpdateInactivityPolicyDto } from '../../application/dtos/inactivity-policy/update-inactivity-policy.dto';
import { Audit } from 'src/core/application/decorators/audit.decorator';

@ApiTags('Inactivity Policy')
@Controller('config/inactivity-policy') // 🔑 RUTA ESPECIALIZADA
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class SystemConfigInactivityPolicyController {
  constructor(
    private readonly getInactivityUseCase: GetInactivityTimeoutUseCase,
    private readonly updateInactivityUseCase: UpdateInactivityTimeoutUseCase,
  ) {}

  @Get()
  @RequirePermissions('ver_configuracion_de_inactividad')
  async getInactivityTimeout() {
    return {
      inactivityTimeoutSeconds: await this.getInactivityUseCase.execute(),
    };
  }

  @Patch()
  @RequirePermissions('editar_configuracion_de_inactividad')
  @Audit('Actualizar Política de Inactividad')
  async updateInactivityTimeout(@Body() dto: UpdateInactivityPolicyDto) {
    await this.updateInactivityUseCase.execute(dto);
    return {
      inactivityTimeoutSeconds: await this.getInactivityUseCase.execute(),
    };
  }
}
