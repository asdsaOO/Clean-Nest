// modules/auth/application/strategies/refresh-token.strategy.ts (CORREGIDO)

import { Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import type { Payload } from '../interfaces/payload.interface';

// Usamos 'jwt-refresh' como nombre de la estrategia
@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(private readonly configService: ConfigService) {
    // OBTENER LA CLAVE DEL REFRESH TOKEN (USANDO LA NUEVA VARIABLE DE ENTORNO)
    const refreshSecret = configService.get<string>('JWT_REFRESH_SECRET');

    // Validamos que la clave exista. Si no existe, es un error de configuración crítico.
    if (!refreshSecret) {
      throw new Error('JWT_REFRESH_SECRET no está configurada en el entorno.');
    }

    super({
      jwtFromRequest: (req: Request) => req.cookies['refresh_token'] || null,
      ignoreExpiration: false,

      // Usamos la clave específica
      secretOrKey: refreshSecret,
    });
  }

  async validate(payload: Payload) {
    // ... (lógica de validación) ...
    return payload;
  }
}
