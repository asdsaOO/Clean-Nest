// core/application/guards/jwt-auth.guard.ts (AJUSTADO)

import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { TokenExpiredError } from 'jsonwebtoken'; // 🔑 Importar el error específico de JWT

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    // Si no es público, pasamos al método handleRequest
    return super.canActivate(context);
  }

  // 🔑 MÉTODO CRÍTICO: Sobrescribir el manejo de errores del token
  handleRequest(err, user, info, context) {
    // Si el error viene de la expiración física del token...
    if (info instanceof TokenExpiredError) {
      // Lanzamos una excepción reconocida para indicar que el token expiró (NO por inactividad).
      // El frontend puede usar este mensaje o código para saber que debe llamar a /auth/refresh.
      throw new UnauthorizedException({
        message: 'Sesión caducada por inactividad. Vuelva a iniciar sesión.',
        code: 'TOKEN_EXPIRED_REFRESH_REQUIRED', // 🔑 Código específico para el frontend
      });
    }

    // Si la estrategia devolvió un error (ej. inactividad o credenciales inválidas en JwtStrategy)
    if (err || !user) {
      // Si la estrategia lanza una UnauthorizedException con un mensaje (como el de Inactividad),
      // 'err' contendrá ese mensaje y será lanzado aquí.
      throw err || new UnauthorizedException();
    }

    // Token válido y no expirado, procede.
    return user;
  }
}
