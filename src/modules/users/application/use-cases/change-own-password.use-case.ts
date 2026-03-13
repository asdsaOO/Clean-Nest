import {
  Inject,
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import type { IPasswordPort } from '../../domain/ports/password.port';
import { ChangePasswordDto } from '../dtos/change-password.dto';
import { UserEntity } from '../../domain/entities/user.entity';
import { PasswordPolicyService } from '../../../system-config/application/services/password-policy.service';

@Injectable()
export class ChangeOwnPasswordUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    @Inject('IPasswordPort') private readonly passwordPort: IPasswordPort,
    private readonly passwordPolicyService: PasswordPolicyService,
  ) {}

  async execute(userId: number, dto: ChangePasswordDto): Promise<UserEntity> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${userId} no encontrado.`);
    }

    // 🚨 Usamos el puerto para comparar
    const isMatch = await this.passwordPort.comparePassword(
      dto.currentPassword,
      user.password,
    );

    if (!isMatch) {
      throw new UnauthorizedException('Contraseña actual incorrecta.');
    }

    if (dto.currentPassword === dto.newPassword) {
      return user; // No hay cambio, retornamos el usuario original.
    }

    await this.passwordPolicyService.validatePassword(dto.newPassword);

    const hashedPassword = await this.passwordPort.hashPassword(
      dto.newPassword,
    );

    const updatedUser = await this.userRepository.update(userId, {
      password: hashedPassword,
    });

    return updatedUser;
  }
}
