// modules/system-config/system-config.module.ts (VERSIÓN FINAL CORREGIDA)

import { Module, Provider } from '@nestjs/common';
import { PrismaModule } from 'src/core/infrastructure/prisma/prisma.module';
import { SystemConfigPrismaRepository } from './infrastructure/repositories/system-config.prisma.repository';

// Controllers
import { SystemConfigController } from './infrastructure/controllers/system-config-password-policy.controller';
import { SystemConfigInactivityPolicyController } from './infrastructure/controllers/system-config-inactivity-policy.controller';
import { SystemConfigLoginAttemptsController } from './infrastructure/controllers/system-config-login-attempts.controller';

// Use cases (Password Policy)
import { GetPasswordPolicyUseCase } from './application/use-cases/password-policy/get-password-policy.use-case';
import { UpdatePasswordPolicyUseCase } from './application/use-cases/password-policy/update-password-policy.use-case';
// Use cases (Inactivity Policy)
import { GetInactivityTimeoutUseCase } from './application/use-cases/inactivity-policy/get-inactivity-timeout.use-case';
import { UpdateInactivityTimeoutUseCase } from './application/use-cases/inactivity-policy/update-inactivity-timeout.use-case';

// Use cases (Login Attempts)
import { UpdateMaxLoginAttemptsUseCase } from './application/use-cases/login-attempts/update-max-login-attempts.use-case';
import { GetMaxLoginAttemptsUseCase } from './application/use-cases/login-attempts/get-max-login-attempts.use-case';

// 1. Providers de Repositorio (Implementación del Puerto)
const repositories: Provider[] = [
  {
    provide: 'ISystemConfigRepository', // ⬅️ TOKEN QUE FALTA RESOLVER
    useClass: SystemConfigPrismaRepository,
  },
];

// 2. Providers de Use Cases
const useCases: Provider[] = [
  GetPasswordPolicyUseCase,
  UpdatePasswordPolicyUseCase,
  GetInactivityTimeoutUseCase, // Asegurarse que estén aquí
  UpdateInactivityTimeoutUseCase, // Asegurarse que estén aquí
  GetMaxLoginAttemptsUseCase,
  UpdateMaxLoginAttemptsUseCase,
];

@Module({
  imports: [PrismaModule],
  controllers: [
    SystemConfigController,
    SystemConfigInactivityPolicyController, // Asegurarse que ambos controladores están registrados
    SystemConfigLoginAttemptsController,
  ],

  // 🔑 CRÍTICO: UNIR TODOS LOS PROVIDERS
  providers: [...repositories, ...useCases],

  // Asegurarse de exportar ambos Use Cases de lectura
  exports: [
    GetPasswordPolicyUseCase,
    GetInactivityTimeoutUseCase,
    GetMaxLoginAttemptsUseCase,
  ],
})
export class SystemConfigModule {}
