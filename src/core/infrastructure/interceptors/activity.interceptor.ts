// core/infrastructure/interceptors/activity.interceptor.ts

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Inject,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import type { IUserRepository } from 'src/modules/users/domain/repositories/user.repository';

@Injectable()
export class ActivityInterceptor implements NestInterceptor {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();

    // Obtener el ID del usuario del objeto 'user' (inyectado por el JwtStrategy)
    const userId = request.user?.id;

    return next.handle().pipe(
      // Se ejecuta DESPUÉS de que la petición fue manejada y va a retornar la respuesta.
      tap(async () => {
        // Solo actualizamos si hay un usuario autenticado
        if (userId) {
          // Usamos el método que acabamos de implementar
          await this.userRepository.updateLastActivity(userId, new Date());
        }
      }),
    );
  }
}
