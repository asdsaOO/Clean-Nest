// core/core.module.ts

import { Module, Global } from '@nestjs/common';
import { PrismaModule } from './infrastructure/prisma/prisma.module';

// Services
import { LogService } from './application/services/log.service';
import { PermissionService } from './application/services/permission.service';

// Infra repositories
import { LogPrismaRepository } from './infrastructure/repositories/log.prisma.repository';
import { PermissionPrismaRepository } from './infrastructure/repositories/permission.prisma.repository';

// ❌ Eliminadas importaciones de UserModule y RoleModule.

@Global()
@Module({
  // 🔑 Limpio: Solo infraestructura y dependencias de bajo nivel.
  imports: [PrismaModule],
  providers: [
    LogService,
    PermissionService,

    {
      provide: 'ILogRepository',
      useClass: LogPrismaRepository,
    },
    {
      provide: 'IPermissionRepository',
      useClass: PermissionPrismaRepository,
    },
  ],
  exports: [
    LogService,
    PermissionService,
    'ILogRepository',
    'IPermissionRepository',
  ],
})
export class CoreModule {}
