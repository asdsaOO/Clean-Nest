// modules/config/application/use-cases/get-password-policy.use-case.ts (AJUSTADO)

import { Inject, Injectable } from '@nestjs/common';
import type { ISystemConfigRepository } from '../../../domain/repositories/system-config.repository';
import { PasswordPolicyDto } from '../../dtos/password-policy/password-policy.dto';

// Prefijo de las keys en la DB
const PREFIX = 'password_policy_';

// 🔑 FUNCIÓN HELPER PARA CONVERTIR snake_case (DB) a camelCase (DTO)
// Ejemplo: 'min_length' -> 'minLength'
const snakeToCamel = (s: string): string =>
  s.replace(/([-_][a-z])/gi, ($1) => {
    return $1.toUpperCase().replace('-', '').replace('_', '');
  });

@Injectable()
export class GetPasswordPolicyUseCase {
  constructor(
    @Inject('ISystemConfigRepository')
    private readonly configRepository: ISystemConfigRepository,
  ) {}

  async execute(): Promise<PasswordPolicyDto> {
    // 1. Obtener todas las configuraciones de política de la DB
    const configs = await this.configRepository.getConfigsByPrefix(PREFIX);

    // 2. Mapear los resultados de la DB al DTO de respuesta
    const policy: Partial<PasswordPolicyDto> = {};

    for (const config of configs) {
      // 🚨 CRÍTICO: dbKeyName es 'min_length', 'require_special', etc.
      const dbKeyName = config.key.replace(PREFIX, '');

      // 🔑 CONVERSIÓN: keyName será 'minLength', 'requireSpecial', etc.
      const keyName = snakeToCamel(dbKeyName);

      let value: string | number | boolean = config.value;

      // Convertir el valor al tipo de dato correcto
      if (config.type === 'number') {
        value = parseInt(config.value, 10) || 0;
      } else if (config.type === 'boolean') {
        // Asume que la DB guarda 'true' o 'false'
        value = config.value.toLowerCase() === 'true';
      }

      // Asignar dinámicamente al objeto DTO (usando la key en camelCase)
      policy[keyName as keyof PasswordPolicyDto] = value as any;
    }

    // 3. Devolver la política con valores por defecto (Si no existe el registro en DB)
    // Ahora, policy.minLength sí existe si se cargó desde la DB.
    return {
      minLength: (policy.minLength as number) ?? 8,
      requireSpecial: (policy.requireSpecial as boolean) ?? true,
      requireNumber: (policy.requireNumber as boolean) ?? true,
      requireUppercase: (policy.requireUppercase as boolean) ?? true,
    } as PasswordPolicyDto;
  }
}
