// core/domain/entities/user.entity.ts
import { RoleEntity } from '../../../roles/domain/entities/role.entity';

export class UserEntity {
  id: number;
  email: string;
  fullName?: string | null;
  username: string;
  password: string;
  isActive: boolean;
  roleId?: number | null;
  avatar?: string | null;
  createdAt?: Date;
  updatedAt?: Date;

  // Propiedades opcionales para navegación (si se cargan)
  role?: RoleEntity | null;

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }
}
