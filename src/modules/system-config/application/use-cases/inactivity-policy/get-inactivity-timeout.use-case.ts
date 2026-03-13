// modules/system-config/application/use-cases/inactivity-policy/get-inactivity-timeout.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import type { ISystemConfigRepository } from '../../../domain/repositories/system-config.repository';

// Clave en la DB y valor por defecto (15 minutos)
const INACTIVITY_KEY = 'security_inactivity_timeout_seconds';
const DEFAULT_TIMEOUT = 900;

@Injectable()
export class GetInactivityTimeoutUseCase {
  constructor(
    @Inject('ISystemConfigRepository')
    private readonly configRepository: ISystemConfigRepository,
  ) {}

  /**
   * Obtiene el tiempo máximo de inactividad en segundos, con un fallback de 900s (15 min).
   */
  async execute(): Promise<number> {
    const config = await this.configRepository.getConfigByKey(INACTIVITY_KEY);

    if (config) {
      // Intenta parsear el valor guardado
      const value = parseInt(config.value, 10);

      // Retorna el valor si es válido y mayor a 0, sino el valor por defecto
      return isNaN(value) || value <= 0 ? DEFAULT_TIMEOUT : value;
    }

    // Si no está en la DB, retornar el valor por defecto
    return DEFAULT_TIMEOUT;
  }
}
