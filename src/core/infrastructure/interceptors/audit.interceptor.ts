import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { LogService } from '../../application/services/log.service';
import { AUDIT_ACTION_KEY } from '../../application/decorators/audit.decorator';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  private readonly logger = new Logger(AuditInterceptor.name);

  constructor(
    private readonly reflector: Reflector,
    private readonly logService: LogService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const actionName = this.reflector.get<string>(
      AUDIT_ACTION_KEY,
      context.getHandler(),
    );

    if (!actionName) return next.handle();

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // Función de log de error asíncrona
    const logErrorAsync = async (err: any) => {
      try {
        await this.logService.logAction(user?.id || null, actionName, request, {
          status: 'ERROR',
          error: err.message,
          stack: err.stack,
        });
      } catch (e) {
        this.logger.error(
          `Fallo crítico al escribir log de auditoría (ERROR): ${e.message}`,
          e.stack,
        );
      }
    };

    return next.handle().pipe(
      // 1. Caso de ÉXITO: Logueamos la acción exitosa con status: 'SUCCESS'
      tap(async (response) => {
        // EVITAR loop: No logueamos la acción de 'Visualización de Logs'
        // ya que el interceptor podría llamarse a sí mismo en ese endpoint.
        if (actionName !== 'Visualización de Logs') {
          try {
            await this.logService.logAction(
              user?.id || null,
              actionName,
              request,
              {
                status: 'SUCCESS',
              },
            );
          } catch (e) {
            this.logger.error(
              `Fallo crítico al escribir log de auditoría (EXITO): ${e.message}`,
              e.stack,
            );
          }
        }
      }),

      // 2. Caso de ERROR: Mantiene la lógica actual de logueo asíncrono
      catchError((err) => {
        // Disparamos el log asíncrono para no bloquear la respuesta
        logErrorAsync(err);

        // Esencial: Relanzar inmediatamente el error HTTP para que la respuesta sea un 4xx/5xx
        return throwError(() => err);
      }),
    );
  }
}
