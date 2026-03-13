// modules/system-config/application/use-cases/get-inactivity-timeout.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import type { ISystemConfigRepository } from '../../../domain/repositories/system-config.repository';

// Clave en la DB
const INACTIVITY_KEY = 'security_inactivity_timeout_seconds';
// Valor por defecto (15 minutos)
const DEFAULT_TIMEOUT = 900;

@Injectable()
export class GetInactivityTimeoutUseCase {
  constructor(
    @Inject('ISystemConfigRepository')
    private readonly configRepository: ISystemConfigRepository,
  ) {}

  /**
   * Obtiene el tiempo máximo de inactividad en segundos.
   */
  async execute(): Promise<number> {
    const config = await this.configRepository.getConfigByKey(INACTIVITY_KEY);

    if (config) {
      // Intentar parsear el valor guardado
      const value = parseInt(config.value, 10);

      // Retorna el valor si es un número válido, sino el valor por defecto
      return isNaN(value) ? DEFAULT_TIMEOUT : value;
    }

    // Si no está en la DB, retornar el valor por defecto
    return DEFAULT_TIMEOUT;
  }
}
