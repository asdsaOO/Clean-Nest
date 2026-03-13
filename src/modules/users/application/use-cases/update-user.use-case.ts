import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from '../dtos/update-user.dto';
import type { IUserRepository } from '../../domain/repositories/user.repository';
import { UserEntity } from '../../domain/entities/user.entity';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    // 🗑️ Removemos la inyección de PasswordService
  ) {}

  async execute(id: number, dto: UpdateUserDto): Promise<UserEntity> {
    const dataToUpdate: Partial<UserEntity> = { ...dto };

    const updatedUser = await this.userRepository.update(id, dataToUpdate);

    if (!updatedUser) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
    }

    return updatedUser;
  }
}
