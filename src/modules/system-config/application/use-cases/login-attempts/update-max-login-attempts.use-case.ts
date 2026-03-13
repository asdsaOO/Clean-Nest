import { Inject, Injectable } from '@nestjs/common';
import type { ISystemConfigRepository } from '../../../domain/repositories/system-config.repository';

const LIMIT_KEY = 'security_max_login_attempts';
// 🔑 Definir el TIPO de configuración para la base de datos
const CONFIG_TYPE = 'SECURITY';

@Injectable()
export class UpdateMaxLoginAttemptsUseCase {
  constructor(
    @Inject('ISystemConfigRepository')
    private readonly configRepository: ISystemConfigRepository,
  ) {}

  async execute(newLimit: number): Promise<void> {
    const limitToSave = Math.max(0, newLimit);

    // 🔑 CORRECCIÓN: Ahora pasamos el tercer argumento (CONFIG_TYPE)
    await this.configRepository.updateConfig(
      LIMIT_KEY,
      String(limitToSave),
      CONFIG_TYPE, // ⬅️ Argumento 'type' añadido
    );
  }
}
