// core/domain/entities/role.entity.ts
import { PermissionEntity } from '../../../../core/domain/entities/permission.entity';

export class RoleEntity {
  id: number;
  code: string;
  name: string;

  description?: string | null;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  // Propiedad opcional si se cargan los permisos anidados (desde RolePermission)
  permissions?: PermissionEntity[];

  constructor(partial: Partial<RoleEntity>) {
    Object.assign(this, partial);
  }
}
