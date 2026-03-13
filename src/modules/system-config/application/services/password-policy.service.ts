// modules/users/application/services/password-policy.service.ts
import { BadRequestException, Injectable } from '@nestjs/common';

import { GetPasswordPolicyUseCase } from '../use-cases/password-policy/get-password-policy.use-case'; // Si Users y Config están en el mismo nivel dentro de 'modules'
@Injectable()
export class PasswordPolicyService {
  constructor(private readonly getPolicyUseCase: GetPasswordPolicyUseCase) {} // Inyectar

  async validatePassword(password: string): Promise<void> {
    // 1. Obtener la política activa de la DB
    const policy = await this.getPolicyUseCase.execute();
    // 2. Aplicar validaciones
    const errors: string[] = [];

    // Longitud Mínima
    if (password.length < policy.minLength) {
      errors.push(
        `La contraseña debe tener al menos ${policy.minLength} caracteres.`,
      );
    }

    // Caracteres especiales (usando una regex simple)
    if (policy.requireSpecial && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('La contraseña debe contener al menos un caracter especial.');
    }

    // Números
    if (policy.requireNumber && !/\d/.test(password)) {
      errors.push('La contraseña debe contener al menos un número.');
    }

    // Mayúsculas
    if (policy.requireUppercase && !/[A-Z]/.test(password)) {
      errors.push('La contraseña debe contener al menos una letra mayúscula.');
    }

    if (errors.length > 0) {
      // 🚨 Lanzar un error con todos los requisitos fallidos
      throw new BadRequestException(
        `La contraseña no cumple con los siguientes requisitos: ${errors.join(' ')}`,
      );
    }
  }
}
