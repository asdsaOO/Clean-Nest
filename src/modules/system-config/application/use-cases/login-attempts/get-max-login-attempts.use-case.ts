// modules/system-config/application/use-cases/security/get-max-login-attempts.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
// Asumo que tienes una interfaz ISystemConfigRepository
import type { ISystemConfigRepository } from '../../../domain/repositories/system-config.repository';

const LIMIT_KEY = 'security_max_login_attempts';
const DEFAULT_LIMIT = 5;

@Injectable()
export class GetMaxLoginAttemptsUseCase {
  constructor(
    @Inject('ISystemConfigRepository')
    private readonly configRepository: ISystemConfigRepository,
  ) {}

  async execute(): Promise<number> {
    const config = await this.configRepository.getConfigByKey(LIMIT_KEY);

    if (config) {
      const value = parseInt(config.value, 10);
      return isNaN(value) || value < 0 ? DEFAULT_LIMIT : value;
    }

    return DEFAULT_LIMIT;
  }
}
