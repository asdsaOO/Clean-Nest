import { LogEntity } from '../entities/log.entity';

/**
 * 1. Define la estructura de los criterios de búsqueda que se pueden aplicar a los Logs.
 */
export interface FindLogsCriteria {
  // Paginación
  limit: number;
  offset: number;

  // Filtros
  userId?: number;
  status?: 'SUCCESS' | 'ERROR'; // Filtro por el estado que acabamos de implementar en el Interceptor
  startDate?: Date; // Rango de fecha inicial
  endDate?: Date; // Rango de fecha final

  // Búsqueda de texto libre (para action, path, etc.)
  searchText?: string;
}

/**
 * 2. Define la estructura de la respuesta para la paginación.
 * Necesitamos los logs de la página actual y el total para calcular las páginas en el frontend.
 */
export type PaginatedLogsResult = {
  logs: LogEntity[];
  total: number; // Conteo total de registros que cumplen con el filtro
};

export interface ILogRepository {
  // Mantenemos la función de creación
  create(data: Partial<LogEntity>): Promise<LogEntity>;

  /**
   * 3. Nuevo método para buscar Logs aplicando filtros y paginación.
   * Reemplaza a findRecent.
   */
  findWithFilters(criteria: FindLogsCriteria): Promise<PaginatedLogsResult>;
}
