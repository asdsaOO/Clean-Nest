import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import type { IPasswordPort } from '../../domain/ports/password.port';
import { ResetPasswordDto } from '../dtos/reset-password.dto';
import { UserEntity } from '../../domain/entities/user.entity';
import { PasswordPolicyService } from '../../../system-config/application/services/password-policy.service';

@Injectable()
export class ResetPasswordUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    @Inject('IPasswordPort') private readonly passwordPort: IPasswordPort,
    private readonly passwordPolicyService: PasswordPolicyService,
  ) {}

  async execute(id: number, dto: ResetPasswordDto): Promise<UserEntity> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
    }
    await this.passwordPolicyService.validatePassword(dto.newPassword);

    // 🚨 Usamos el puerto para hashear
    const hashedPassword = await this.passwordPort.hashPassword(
      dto.newPassword,
    );

    const updatedUser = await this.userRepository.update(id, {
      password: hashedPassword,
    });

    if (!updatedUser) {
      // Aunque es redundante si el ID es válido, es un buen chequeo de fallos de DB
      throw new NotFoundException(`Fallo al actualizar el usuario ${id}.`);
    }

    return updatedUser;
  }
}
