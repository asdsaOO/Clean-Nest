import {
  Controller,
  Get,
  Query,
  ParseIntPipe,
  ParseFloatPipe,
} from '@nestjs/common';
// 1. CORRECCIÓN: Usamos el nuevo nombre de la clase y asumimos la nueva ruta/nombre de archivo
import { GetLogsWithFiltersUseCase } from '../../application/uses-cases/get-logs-with-filters.use-case';
import { RequirePermissions } from 'src/core/application/decorators/permissions.decorator';
import { Audit } from 'src/core/application/decorators/audit.decorator';
import { GetLogsDto } from '../../application/dtos/get-logs-with-filters.dto';

@Controller('logs')
export class LogsController {
  // 2. CORRECCIÓN: Inyectamos el Use Case con el nombre actualizado
  constructor(
    private readonly getLogsWithFiltersUseCase: GetLogsWithFiltersUseCase,
  ) {}

  @Get()
  @RequirePermissions('ver_logs')
  @Audit('Visualización de Logs')
  // 3. RECIBIR EL DTO COMPLETO
  async getLogs(@Query() criteria: GetLogsDto) {
    // 4. PREPARAR CRITERIOS para el Use Case
    const limit = Number(criteria.limit) || 50;
    const offset = Number(criteria.offset) || 0;
    const userId = criteria.userId ? Number(criteria.userId) : undefined;

    // El Use Case espera un objeto de tipo FindLogsCriteria, que necesita Dates, no strings
    const searchCriteria = {
      limit,
      offset,
      userId,
      searchText: criteria.searchText,
      status: criteria.status,
      // Convertimos las strings de fecha (ISO 8601) a objetos Date si existen
      startDate: criteria.startDate ? new Date(criteria.startDate) : undefined,
      endDate: criteria.endDate ? new Date(criteria.endDate) : undefined,
    };

    // 5. Llamamos al Use Case con los criterios preparados
    return await this.getLogsWithFiltersUseCase.execute(searchCriteria);
  }
}
