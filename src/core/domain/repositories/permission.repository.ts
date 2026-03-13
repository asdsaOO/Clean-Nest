import { PermissionEntity } from '../entities/permission.entity';

export interface IPermissionRepository {
  // CRUD básico
  findById(id: number): Promise<PermissionEntity | null>;
  findAll(): Promise<PermissionEntity[]>;
  create(permission: Partial<PermissionEntity>): Promise<PermissionEntity>;
  update(
    id: number,
    data: Partial<PermissionEntity>,
  ): Promise<PermissionEntity>;

  // Métodos específicos
  findTree(): Promise<PermissionEntity[]>; // Estructura jerárquica (padre-hijo)
}
