import { Inject, Injectable } from '@nestjs/common';
// 🗑️ ELIMINADO: Request
import type { IRoleRepository } from '../../domain/repositories/role.reporsitory';
// 🗑️ ELIMINADO: LogService

@Injectable()
export class DeleteRoleUseCase {
  constructor(
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
    // 🗑️ ELIMINADO: private readonly logService: LogService,
  ) {}

  // 🗑️ ELIMINADO: req: Request, userId: number | null
  async execute(id: number) {
    const role = await this.roleRepository.remove(id);
    // 🗑️ ELIMINADO: Log
    // Nota: Es mejor devolver el objeto eliminado para que el Interceptor lo registre.
    // Si roleRepository.remove devuelve la entidad eliminada, cámbialo a: return role;
    return { message: `Rol ${role.name} (${id}) eliminado` };
  }
}
