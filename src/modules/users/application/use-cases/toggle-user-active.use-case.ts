import {
  Inject,
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import { UserEntity } from '../../domain/entities/user.entity';
// Asegúrate de que este ID de rol sea una constante centralizada en tu proyecto
const SUPER_ADMIN_ROLE_ID = 3;

@Injectable()
export class ToggleUserActiveUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
  ) {}

  async execute(userId: number, currentUserId: number): Promise<UserEntity> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${userId} no encontrado.`);
    }

    if (userId === currentUserId && user.isActive) {
      throw new BadRequestException('No puedes desactivar tu propio usuario.');
    }

    // Restricción: Super Admin no se puede desactivar
    const SUPER_ADMIN_ROLE_ID = 3;
    if (user.roleId === SUPER_ADMIN_ROLE_ID && user.isActive) {
      throw new BadRequestException(
        'El Super Administrador no puede ser desactivado.',
      );
    }

    // Ejecutamos toggle automático
    return this.userRepository.toggleActive(userId, !user.isActive);
  }
}
