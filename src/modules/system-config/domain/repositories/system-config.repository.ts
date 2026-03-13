// modules/config/domain/repositories/config.repository.ts

import { SystemConfig } from '@prisma/client'; // Usa el tipo generado por Prisma

export interface ISystemConfigRepository {
  /** Obtiene una lista de configuraciones basadas en un prefijo (ej: 'password_policy_') */
  getConfigsByPrefix(prefix: string): Promise<SystemConfig[]>;

  /** Actualiza un valor por su clave (key). */
  updateConfig(key: string, value: string, type: string): Promise<SystemConfig>;

  /** Obtiene un valor por su clave. */
  getConfigByKey(key: string): Promise<SystemConfig | null>;
}
