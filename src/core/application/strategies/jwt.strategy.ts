// modules/auth/application/strategies/jwt.strategy.ts (AJUSTADO PARA INACTIVIDAD)

import { Strategy, ExtractJwt } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import type { IUserRepository } from '../../../modules/users/domain/repositories/user.repository';
import type { Payload } from '../interfaces/payload.interface';
// 🔑 Importar el Use Case de Configuración
import { GetInactivityTimeoutUseCase } from '../../../modules/system-config/application/use-cases/inactivity-policy/get-inactivity-timeout.use-case';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    private readonly configService: ConfigService,
    // 🔑 INYECCIÓN DEL USE CASE DE INACTIVIDAD
    private readonly getInactivityTimeoutUseCase: GetInactivityTimeoutUseCase,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.['access_token'] || null,
      ]),
      ignoreExpiration: false,
      secretOrKey:
        configService.get<string>('JWT_SECRET') ||
        '2abfe41598fd02f84995e97f40f9123f',
    });
  }

  async validate(payload: Payload) {
    const userId = +payload.sub;

    if (isNaN(userId) || userId <= 0) {
      throw new UnauthorizedException('ID de usuario de token no válido.');
    }

    // 1. 🔑 USAR EL MÉTODO OPTIMIZADO (UserAuthData incluye lastActivityAt)
    const user = await this.userRepository.findUserAuthData(userId);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Usuario inactivo o no encontrado.');
    }

    // --- 2. VALIDACIÓN DE BLOQUEO POR INACTIVIDAD ---

    // a. Obtener el timeout configurable (en segundos)
    const timeoutSeconds = await this.getInactivityTimeoutUseCase.execute();

    const lastActivityTime = user.lastActivityAt;
    const now = new Date();

    // b. Calcular la duración de la inactividad en segundos
    // (now - lastActivityTime) / 1000
    const inactiveDurationSeconds =
      (now.getTime() - lastActivityTime.getTime()) / 1000;

    // c. Aplicar la regla de seguridad
    if (inactiveDurationSeconds > timeoutSeconds) {
      // Registrar el evento para auditoría
      console.warn(
        `[INACTIVIDAD BLOQUEADA] Usuario ID ${userId} inactivo por ${Math.round(inactiveDurationSeconds)}s. Límite: ${timeoutSeconds}s.`,
      );

      throw new UnauthorizedException(
        'Sesión caducada por inactividad. Vuelva a iniciar sesión.',
      );
    }
    //

    // 3. Si pasa la validación, devolvemos los datos mínimos para req.user
    // NOTA: El objeto 'user' completo (UserAuthData) es el que devolvemos aquí.
    return user;
  }
}
