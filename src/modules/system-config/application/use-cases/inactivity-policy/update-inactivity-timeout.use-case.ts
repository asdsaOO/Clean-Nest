// modules/system-config/application/use-cases/update-inactivity-timeout.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import type { ISystemConfigRepository } from '../../../domain/repositories/system-config.repository';
import { UpdateInactivityPolicyDto } from '../../dtos/inactivity-policy/update-inactivity-policy.dto';

// Clave en la DB
const INACTIVITY_KEY = 'security_inactivity_timeout_seconds';
const TYPE = 'number';

@Injectable()
export class UpdateInactivityTimeoutUseCase {
  constructor(
    @Inject('ISystemConfigRepository')
    private readonly configRepository: ISystemConfigRepository,
  ) {}

  /**
   * Actualiza el tiempo máximo de inactividad en la base de datos.
   */
  async execute(dto: UpdateInactivityPolicyDto): Promise<void> {
    const value = String(dto.inactivityTimeoutSeconds);

    // Usa el método updateConfig (que maneja upsert) del repositorio
    await this.configRepository.updateConfig(INACTIVITY_KEY, value, TYPE);
  }
}
