// modules/system-config/infrastructure/controllers/security-policy.controller.ts

import {
  Controller,
  Get,
  Patch,
  Body,
  UseGuards,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/core/application/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/core/application/guards/permissions.guard';
import { RequirePermissions } from 'src/core/application/decorators/permissions.decorator';
import { GetMaxLoginAttemptsUseCase } from '../../application/use-cases/login-attempts/get-max-login-attempts.use-case';
import { UpdateMaxLoginAttemptsUseCase } from '../../application/use-cases/login-attempts/update-max-login-attempts.use-case'; // 🔑 Nuevo Use Case
import { UpdateLoginAttemptsDto } from '../../application/dtos/login-attempts/update-login-attempts.dto'; // 🔑 Nuevo DTO
import { Audit } from 'src/core/application/decorators/audit.decorator';

@ApiTags('Login Attempts')
@Controller('config/login-attempts') // Ruta específica
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class SystemConfigLoginAttemptsController {
  constructor(
    private readonly getAttemptsUseCase: GetMaxLoginAttemptsUseCase,
    private readonly updateAttemptsUseCase: UpdateMaxLoginAttemptsUseCase,
  ) {}

  @Get()
  @RequirePermissions('ver_configuracion_de_intentos_de_inicio_de_sesion')
  async getMaxLoginAttempts() {
    const limit = await this.getAttemptsUseCase.execute();
    return { maxAttempts: limit };
  }

  @Patch()
  @RequirePermissions('editar_configuracion_de_intentos_de_inicio_de_sesion')
  @Audit('Actualizar Límite de Intentos de Login')
  async updateMaxLoginAttempts(@Body() dto: UpdateLoginAttemptsDto) {
    await this.updateAttemptsUseCase.execute(dto.maxAttempts);

    // Devolvemos el valor actualizado
    const limit = await this.getAttemptsUseCase.execute();
    return {
      maxAttempts: limit,
      message: 'Límite de intentos de login actualizado.',
    };
  }
}
