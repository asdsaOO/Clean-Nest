import { RoleEntity } from '../entities/role.entity';
import { PermissionEntity } from '../../../../core/domain/entities/permission.entity';

export interface IRoleRepository {
  // CRUD básico
  findById(id: number): Promise<RoleEntity | null>;
  findAll(): Promise<RoleEntity[]>;
  create(role: Partial<RoleEntity>): Promise<RoleEntity>;
  update(id: number, data: Partial<RoleEntity>): Promise<RoleEntity>;

  isRoleInUse(roleId: number): Promise<boolean>;

  toggleActive(id: number): Promise<RoleEntity>;
  remove(id: number): Promise<RoleEntity>;

  // Métodos específicos
  assignPermission(roleId: number, permissionId: number): Promise<RoleEntity>;
  setPermissions(
    roleId: number,
    permissionCodes: string[],
  ): Promise<RoleEntity>;
  getPermissions(roleId: number): Promise<PermissionEntity[]>;
}
