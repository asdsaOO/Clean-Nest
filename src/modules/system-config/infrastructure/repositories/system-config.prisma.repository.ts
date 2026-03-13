// modules/config/infrastructure/repositories/config.prisma.repository.ts

import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/prisma/prisma.service';
import { ISystemConfigRepository } from '../../domain/repositories/system-config.repository';
import { SystemConfig } from '@prisma/client';

@Injectable()
export class SystemConfigPrismaRepository implements ISystemConfigRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getConfigsByPrefix(prefix: string): Promise<SystemConfig[]> {
    return this.prisma.systemConfig.findMany({
      where: {
        key: {
          startsWith: prefix, // Buscar keys que empiecen con el prefijo
        },
      },
    });
  }

  async updateConfig(
    key: string,
    value: string,
    type: string,
  ): Promise<SystemConfig> {
    // Upsert: Si existe, actualiza; si no, crea.
    return this.prisma.systemConfig.upsert({
      where: { key: key },
      update: { value, type },
      create: { key, value, type },
    });
  }

  async getConfigByKey(key: string): Promise<SystemConfig | null> {
    return this.prisma.systemConfig.findUnique({ where: { key } });
  }
}
