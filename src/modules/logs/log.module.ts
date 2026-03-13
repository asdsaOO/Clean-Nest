import { Module } from '@nestjs/common';
import { LogsController } from './infrastructure/controller/logs.controller';

import { GetLogsWithFiltersUseCase } from './application/uses-cases/get-logs-with-filters.use-case';

import { LogService } from '../../core/application/services/log.service';
import { LogPrismaRepository } from '../../core/infrastructure/repositories/log.prisma.repository';
import { PrismaService } from '../../core/infrastructure/prisma/prisma.service';

@Module({
  controllers: [LogsController],
  providers: [
    PrismaService,
    LogService,
    GetLogsWithFiltersUseCase,
    {
      provide: 'ILogRepository',
      useClass: LogPrismaRepository,
    },
  ],
  exports: [],
})
export class LogModule {}
