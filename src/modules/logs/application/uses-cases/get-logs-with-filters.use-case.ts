// Nota: Renombré el archivo a get-logs-with-filters.use-case.ts
import { Inject, Injectable } from '@nestjs/common';
import type {
  ILogRepository,
  FindLogsCriteria,
  PaginatedLogsResult,
} from '../../../../core/domain/repositories/log.repository';

@Injectable()
export class GetLogsWithFiltersUseCase {
  constructor(
    @Inject('ILogRepository') private readonly logRepository: ILogRepository,
  ) {}

  async execute(criteria: FindLogsCriteria): Promise<PaginatedLogsResult> {
    return this.logRepository.findWithFilters(criteria);
  }
}
