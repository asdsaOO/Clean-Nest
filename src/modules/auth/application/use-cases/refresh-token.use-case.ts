import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Payload } from 'src/core/application/interfaces/payload.interface';
import { Request } from 'express';
import { LogService } from 'src/core/application/services/log.service';
import type { IUserRepository } from 'src/modules/users/domain/repositories/user.repository';
import { TokenService } from '../services/token.service';

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    private readonly tokenService: TokenService,
    private readonly logService: LogService,
  ) {}

  async execute(refreshToken: string, req: Request) {
    try {
      // 1. Verificar token
      const payload = this.tokenService.verifyToken(refreshToken);

      // 🚨 CORRECCIÓN
      // Convertimos el 'sub' (string | number) a number, ya que findById lo espera.
      const userId = Number(payload.sub);

      if (isNaN(userId) || userId <= 0) {
        throw new UnauthorizedException('ID de usuario inválido en el token.');
      }

      // 2. Verificar usuario actual en DB
      // Usamos el ID numérico convertido
      const user = await this.userRepository.findById(userId);

      if (!user || !user.isActive) {
        throw new UnauthorizedException('Usuario inactivo o no encontrado.');
      }

      // 3. Generar nuevo Access Token
      const newPayload: Payload = {
        email: user.email,
        sub: user.id, // user.id ya es number
        roleId: user.roleId,
      };

      const newAccessToken = this.tokenService.generateAccessToken(newPayload);

      // 4. Log
      await this.logService.logAction(
        user.id,
        'Refresh token (nuevo access)',
        req,
      );

      return { newAccessToken, userId: user.id };
    } catch (e) {
      throw new UnauthorizedException('Refresh token inválido o expirado');
    }
  }
}
