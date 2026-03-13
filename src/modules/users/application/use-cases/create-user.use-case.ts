// modules/users/application/use-cases/create-user.use-case.ts

import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dtos/create-user.dto';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import { PasswordService } from '../services/password.service';
// ✨ IMPORTAMOS EL REPOSITORIO DE ROLES
import type { IRoleRepository } from '../../../roles/domain/repositories/role.reporsitory';
import { PasswordPolicyService } from 'src/modules/system-config/application/services/password-policy.service';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
    private readonly passwordService: PasswordService,
    private readonly passwordPolicyService: PasswordPolicyService,
  ) {}

  async execute(dto: CreateUserDto) {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new BadRequestException(
        `El email ${dto.email} ya está registrado.`,
      );
    }
    // Validar la contraseña contra la política
    await this.passwordPolicyService.validatePassword(dto.password);

    if (dto.roleId) {
      const existingRole = await this.roleRepository.findById(dto.roleId);
      if (!existingRole) {
        // Lanzamos un error claro para el cliente HTTP
        throw new BadRequestException(
          `El Role con ID ${dto.roleId} no existe.`,
        );
      }
    }

    const hashedPassword = await this.passwordService.hashPassword(
      dto.password,
    );

    const userData = {
      ...dto,
      password: hashedPassword,
      isActive: true,
      roleId: dto.roleId ?? null,
    };

    return this.userRepository.create(userData);
  }
}
