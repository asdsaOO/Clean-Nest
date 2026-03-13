import { Injectable } from '@nestjs/common';
import {
  ILogRepository,
  FindLogsCriteria,
  PaginatedLogsResult,
} from '../../../core/domain/repositories/log.repository';
import { LogEntity } from '../../../core/domain/entities/log.entity';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client'; // Importamos Prisma para tipos y la cláusula Where

@Injectable()
export class LogPrismaRepository implements ILogRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Genera el objeto de cláusula WHERE de Prisma basado en los criterios de búsqueda.
   */
  private buildWhereClause(criteria: FindLogsCriteria): Prisma.LogWhereInput {
    const where: Prisma.LogWhereInput = {};

    // 1. FILTRO por Usuario
    if (criteria.userId) {
      where.userId = criteria.userId;
    }

    // 2. FILTRO por Rango de Fechas
    if (criteria.startDate || criteria.endDate) {
      where.createdAt = {};
      if (criteria.startDate) {
        // gte: Greater Than or Equal (mayor o igual)
        where.createdAt.gte = criteria.startDate;
      }
      if (criteria.endDate) {
        // lte: Less Than or Equal (menor o igual)
        // Añadimos 24 horas menos 1ms para asegurar que incluye todo el día final
        const endOfDay = new Date(criteria.endDate.getTime());
        endOfDay.setDate(endOfDay.getDate() + 1);
        endOfDay.setMilliseconds(endOfDay.getMilliseconds() - 1);
        where.createdAt.lte = endOfDay;
      }
    }

    // 3. FILTRO por Estado (SUCCESS o ERROR)
    if (criteria.status) {
      // Nota: Aquí se usa 'Json' para buscar el campo 'status' dentro del campo 'extra'
      where.extra = {
        path: ['status'],
        equals: criteria.status,
      };
    }

    // 4. BÚSQUEDA por Texto (action, path, ip, email de usuario)
    if (criteria.searchText) {
      const search = criteria.searchText.toLowerCase();
      // Usamos 'OR' para buscar en múltiples campos
      where.OR = [
        { action: { contains: search, mode: 'insensitive' } }, // insensitive mode para PostgreSQL
        { path: { contains: search, mode: 'insensitive' } },
        { ip: { contains: search, mode: 'insensitive' } },
        // Búsqueda dentro del usuario relacionado
        { user: { email: { contains: search, mode: 'insensitive' } } },
        { user: { fullName: { contains: search, mode: 'insensitive' } } },
      ];
    }

    return where;
  }

  /**
   * Reemplaza findRecent. Obtiene los Logs aplicando filtros y paginación.
   */
  async findWithFilters(
    criteria: FindLogsCriteria,
  ): Promise<PaginatedLogsResult> {
    const whereClause = this.buildWhereClause(criteria);

    // 1. Obtener el conteo total de registros que cumplen el filtro (para la paginación)
    const total = await this.prisma.log.count({ where: whereClause });

    // 2. Obtener los logs paginados y filtrados
    const logs = await this.prisma.log.findMany({
      where: whereClause,
      take: criteria.limit,
      skip: criteria.offset,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            fullName: true,
          },
        },
      },
    });

    // Mapeamos cada registro a entidad
    const logEntities = logs.map((log) => new LogEntity(log));

    return {
      logs: logEntities,
      total: total,
    };
  }

  // Mantenemos la función de creación sin cambios
  async create(data: Partial<LogEntity>): Promise<LogEntity> {
    if (!data.action) {
      throw new Error("El campo 'action' es obligatorio para crear un Log.");
    }

    const createdLog = await this.prisma.log.create({
      data: {
        userId: data.userId ?? null,
        action: data.action,
        method: data.method ?? null,
        path: data.path ?? null,
        ip: data.ip ?? null,
        extra: data.extra ?? null,
      },
    });

    return new LogEntity(createdLog);
  }
}
