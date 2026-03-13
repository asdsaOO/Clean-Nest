// core/application/services/permission.service.ts

import { Injectable, Inject } from '@nestjs/common';
import type { IRoleRepository } from '../../../modules/roles/domain/repositories/role.reporsitory';
import type { IUserRepository } from '../../../modules/users/domain/repositories/user.repository';
import { PermissionEntity } from '../../../core/domain/entities/permission.entity';

@Injectable()
export class PermissionService {
  private userPermissionsCache = new Map<number, Set<string>>();

  constructor(
    @Inject('IUserRepository') private readonly userRepository: IUserRepository,
    @Inject('IRoleRepository') private readonly roleRepository: IRoleRepository,
  ) {}

  /**
   * Obtiene y cachea los códigos de permiso de un usuario.
   */
  async getPermissionsByUserId(userId: number): Promise<Set<string>> {
    if (this.userPermissionsCache.has(userId)) {
      return this.userPermissionsCache.get(userId)!;
    }

    // 1. Obtener el usuario para obtener su roleId
    const user = await this.userRepository.findById(userId);
    if (!user || !user.roleId) {
      // Retorna un set vacío si no hay usuario o rol asignado
      const emptySet = new Set<string>();
      this.userPermissionsCache.set(userId, emptySet);
      return emptySet;
    }

    // 2. Obtener los permisos del rol (usando el repositorio de roles)
    const permissions: PermissionEntity[] =
      await this.roleRepository.getPermissions(user.roleId);

    // 3. Mapear a un Set de códigos para búsqueda rápida
    const permissionCodes = new Set(permissions.map((p) => p.code));

    // 4. Cachear y devolver
    this.userPermissionsCache.set(userId, permissionCodes);
    return permissionCodes;
  }

  /**
   * Método principal usado por el PermissionsGuard.
   */
  async userHasPermission(
    userId: number,
    requiredPermissions: string[],
  ): Promise<boolean> {
    const userPermissions = await this.getPermissionsByUserId(userId);

    // Si el usuario es un superusuario (código de permiso especial), siempre pasa
    if (userPermissions.has('is_superuser')) {
      return true;
    }

    // Chequear si el usuario tiene *al menos uno* de los permisos requeridos
    return requiredPermissions.some((perm) => userPermissions.has(perm));
  }
}
