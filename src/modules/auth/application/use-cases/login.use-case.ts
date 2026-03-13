import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { compare } from 'bcrypt';
import { Request } from 'express';
import { LogService } from 'src/core/application/services/log.service';
import type { IUserRepository } from 'src/modules/users/domain/repositories/user.repository';
import { LoginDto } from '../dtos/login.dto';
import { TokenService } from '../services/token.service';
import { Payload } from 'src/core/application/interfaces/payload.interface';
// 🔑 Importar el Use Case de configuración del límite
import { GetMaxLoginAttemptsUseCase } from 'src/modules/system-config/application/use-cases/login-attempts/get-max-login-attempts.use-case';

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    private readonly tokenService: TokenService,
    private readonly logService: LogService,
    private readonly getMaxAttemptsUseCase: GetMaxLoginAttemptsUseCase,
  ) { }

  async execute(loginDto: LoginDto, req: Request) {
    const { email, password } = loginDto;
    const trimmedEmail = email.toLowerCase().trim();

    // 1. Buscar usuario
    // Nota: findByEmail debe devolver UserEntity | null
    let user = await this.userRepository.findByEmail(trimmedEmail);
    const maxAttempts = await this.getMaxAttemptsUseCase.execute();

    // 2. Validar password
    let isMatch = false;
    if (user && user.password) {
      isMatch = await compare(password, user.password);
    }

    // --- LÓGICA DE FALLO Y BLOQUEO ---
    if (!user || !isMatch) {
      if (user) {
        // Incrementar el contador y desactivar si se alcanza el límite.
        await this.userRepository.incrementFailedAttempts(user.id, maxAttempts);
        user = await this.userRepository.findByEmail(trimmedEmail);
      }

      // Log de fallo
      await this.logService.logAction(
        user?.id || null,
        `Login fallido (${trimmedEmail})`,
        req,
      );
      throw new UnauthorizedException('Credenciales iasdsdnválidas');
    }
    // --- FIN LÓGICA DE FALLO ---

    // 3. Validar estado del usuario (incluye bloqueo por intentos fallidos)
    // El 'user' aquí ya tiene el estado actualizado (recargado en el bloque de fallo) o el estado original.
    // Garantizamos que 'user' no es null aquí, ya que 'isMatch' fue true.

    if (!user.isActive) {
      // El error 'possibly null' ya no debería saltar aquí
      throw new UnauthorizedException(
        'Tu cuenta ha sido desactivada. Contacta al administrador o espera a la reactivación automática.',
      );
    }

    // 4. LÓGICA DE ÉXITO: Resetear el contador y generar tokens

    // Resetear el contador de intentos fallidos
    await this.userRepository.resetFailedAttempts(user.id);

    // Generar Tokens
    const payload: Payload = {
      email: user.email,
      sub: user.id,
      roleId: user.roleId,
    };

    const accessToken = this.tokenService.generateAccessToken(payload);
    const refreshToken = this.tokenService.generateRefreshToken(payload);

    // Actualizar la última actividad
    await this.userRepository.updateLastActivity(user.id, new Date());

    // 5. Log de éxito
    await this.logService.logAction(user.id, `Login exitoso`, req);

    // Retornamos usuario limpio y tokens
    const { password: _, ...userWithoutPass } = user;
    return {
      user: userWithoutPass,
      accessToken,
      refreshToken,
    };
  }
}
