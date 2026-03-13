import { Injectable, Inject } from '@nestjs/common';
import { Request } from 'express';
// 1. IMPORTA LA INTERFAZ DE TU DOMINIO
import type { ILogRepository } from '../../domain/repositories/log.repository';
import { LogEntity } from '../../domain/entities/log.entity';

@Injectable()
export class LogService {
  // 2. INYECTA Y DECLARA EL TIPO DE LA PROPIEDAD
  // 'ILogRepository' es el token de inyección.
  // this.logRepository tendrá el tipo ILogRepository, resolviendo el error.
  constructor(
    @Inject('ILogRepository') private logRepository: ILogRepository,
  ) {}

  // Helper para obtener IP (sin cambios)
  private getClientIp(req: Request): string | null {
    const xff = req.headers['x-forwarded-for'];
    if (xff) {
      return Array.isArray(xff) ? xff[0].trim() : xff.split(',')[0].trim();
    }
    return req.socket.remoteAddress || null;
  }

  async logAction(
    userId: number | null,
    action: string,
    req: Request,
    extra: object = {},
  ): Promise<void> {
    const logData: Partial<LogEntity> = {
      userId: userId,
      action: action,
      method: req.method,
      path: req.path,
      ip: this.getClientIp(req),
      extra: extra,
    };

    // 3. Llama al repositorio para guardar
    await this.logRepository.create(logData);
  }
}
