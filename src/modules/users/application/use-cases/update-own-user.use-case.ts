import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import { UpdateOwnProfileDto } from '../dtos/update-own-user.dto';
import { UserEntity } from '../../domain/entities/user.entity';

@Injectable()
export class UpdateOwnProfileUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly repository: IUserRepository,
  ) {}

  /**
   * Permite que un usuario actualice su propia información de perfil.
   * @param userId El ID del usuario autenticado (extraído del token).
   * @param dto Los datos a actualizar.
   * @returns La entidad de usuario actualizada.
   */
  async execute(userId: number, dto: UpdateOwnProfileDto): Promise<UserEntity> {
    // 1. Verificar que el usuario existe (opcional si el guardia ya lo hizo, pero seguro)
    const existingUser = await this.repository.findById(userId);
    if (!existingUser) {
      // Esto solo debería pasar si la cuenta fue eliminada después de la autenticación
      throw new NotFoundException(`Usuario con ID ${userId} no encontrado.`);
    }

    // 2. Limpiar DTO y preparar datos
    // Aquí se podría añadir lógica para validar si el email/username ya está en uso.

    // 3. Realizar la actualización en el repositorio
    const updatedUser = await this.repository.update(userId, dto);

    // 4. Devolver la entidad actualizada
    return updatedUser;
  }
}
