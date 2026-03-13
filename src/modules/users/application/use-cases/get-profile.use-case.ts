import {
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException, // 🚨 Añadido para errores de ID inválido
} from '@nestjs/common';
import type { IUserRepository } from '../../domain/repositories/user.repository';
// Importa la entidad UserAuthData si quieres un tipado más estricto,
// o simplemente devuelve el UserEntity completo si es suficiente.

@Injectable()
export class GetProfileUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
  ) {}

  /**
   * Obtiene el perfil completo (rol y permisos) de un usuario.
   */
  async execute(userId: number) {
    // 🚨 CORRECCIÓN CLAVE: Validamos que el ID sea un número válido al inicio
    if (typeof userId !== 'number' || isNaN(userId) || userId <= 0) {
      // Si llega aquí, significa que la extracción del token falló.
      // Usamos UnauthorizedException ya que el token/ID es el problema.
      throw new UnauthorizedException(
        'El ID de usuario proporcionado por el token es inválido.',
      );
    }

    const userProfileData = await this.userRepository.findUserAuthData(userId);

    if (!userProfileData) {
      // Si el ID es válido (ej: 3) pero el usuario no existe en DB
      throw new NotFoundException(
        `Perfil de usuario con ID ${userId} no encontrado.`,
      );
    }

    return userProfileData;
  }
}
