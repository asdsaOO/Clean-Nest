// core/infrastructure/repositories/role.prisma.repository.ts

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../../../core/infrastructure/prisma/prisma.service';
import { IRoleRepository } from '../../domain/repositories/role.reporsitory';
import { RoleEntity } from '../../domain/entities/role.entity';
import { PermissionEntity } from '../../../../core/domain/entities/permission.entity';

@Injectable()
export class RolePrismaRepository implements IRoleRepository {
  constructor(private readonly prisma: PrismaService) {}

  // --- FIND BY ID CON PERMISOS ---
  async findById(id: number): Promise<RoleEntity | null> {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
      },
    });

    if (!role) return null;

    const perms =
      role.permissions?.map((p) => new PermissionEntity(p.permission)) || [];
    return new RoleEntity({ ...role, permissions: perms });
  }

  // --- FIND ALL CON PERMISOS ---
  async findAll(): Promise<RoleEntity[]> {
    const roles = await this.prisma.role.findMany({
      include: {
        permissions: {
          include: { permission: true },
        },
      },
    });

    return roles.map((r) => {
      const perms =
        r.permissions?.map((p) => new PermissionEntity(p.permission)) || [];
      return new RoleEntity({ ...r, permissions: perms });
    });
  }

  // --- CREATE ---
  async create(role: Partial<RoleEntity>): Promise<RoleEntity> {
    const { id, users, permissions, ...data } = role as any;

    // Generar code si no viene
    if (!data.code) {
      if (!data.name) {
        throw new BadRequestException(
          'El campo "name" es obligatorio para generar el "code".',
        );
      }
      data.code = data.name.toLowerCase().replace(/\s+/g, '_');
    }

    const created = await this.prisma.role.create({ data });

    // Asignar permisos si vienen
    if (permissions?.length > 0) {
      await this.setPermissions(
        created.id,
        permissions.map((p: PermissionEntity) => p.code),
      );
    }

    const perms =
      permissions?.map((p: PermissionEntity) => new PermissionEntity(p)) || [];
    return new RoleEntity({ ...created, permissions: perms });
  }

  // --- UPDATE ---
  async update(id: number, role: Partial<RoleEntity>): Promise<RoleEntity> {
    const { users, permissions, ...dataToUpdate } = role as any;

    const updated = await this.prisma.role.update({
      where: { id },
      data: dataToUpdate,
    });

    // Actualizar permisos si vienen
    if (permissions) {
      await this.setPermissions(
        id,
        permissions.map((p: PermissionEntity) => p.code),
      );
    }

    const perms =
      permissions?.map((p: PermissionEntity) => new PermissionEntity(p)) || [];
    return new RoleEntity({ ...updated, permissions: perms });
  }

  // --- TOGGLE ACTIVE ---
  async toggleActive(id: number): Promise<RoleEntity> {
    const role = await this.prisma.role.findUnique({ where: { id } });

    if (!role) {
      throw new NotFoundException(`Rol con ID ${id} no encontrado.`);
    }

    if (role.code === 'super_admin' && role.isActive) {
      throw new BadRequestException(
        'El rol Super Administrador no puede ser desactivado.',
      );
    }

    if (role.isActive) {
      const userCount = await this.prisma.user.count({ where: { roleId: id } });
      if (userCount > 0) {
        throw new BadRequestException(
          'Este rol está siendo usado por uno o más usuarios y no puede desactivarse.',
        );
      }
    }

    const updated = await this.prisma.role.update({
      where: { id },
      data: { isActive: !role.isActive },
    });

    // Traer permisos
    const perms = await this.getPermissions(id);
    return new RoleEntity({ ...updated, permissions: perms });
  }

  // --- REMOVE ---
  async remove(id: number): Promise<RoleEntity> {
    const role = await this.prisma.role.findUnique({ where: { id } });
    if (!role) throw new NotFoundException(`Rol con ID ${id} no encontrado.`);

    if (role.code === 'super_admin') {
      throw new BadRequestException(
        'El rol Super Administrador no puede ser eliminado.',
      );
    }

    const deleted = await this.prisma.role.delete({ where: { id } });
    return new RoleEntity({ ...deleted, permissions: [] });
  }

  // --- PERMISSIONS ---
  async assignPermission(
    roleId: number,
    permissionId: number,
  ): Promise<RoleEntity> {
    await this.prisma.rolePermission.create({ data: { roleId, permissionId } });
    const role = await this.findById(roleId);
    if (!role)
      throw new NotFoundException(
        `Rol con ID ${roleId} no encontrado después de asignar permiso.`,
      );
    return role;
  }

  async getPermissions(roleId: number): Promise<PermissionEntity[]> {
    const rolePermissions = await this.prisma.rolePermission.findMany({
      where: { roleId },
      include: { permission: true },
    });
    return rolePermissions.map((rp) => new PermissionEntity(rp.permission));
  }

  async setPermissions(
    roleId: number,
    permissionCodes: string[],
  ): Promise<RoleEntity> {
    await this.prisma.rolePermission.deleteMany({ where: { roleId } });

    if (permissionCodes.length > 0) {
      const permissions = await this.prisma.permission.findMany({
        where: { code: { in: permissionCodes } },
        select: { id: true },
      });

      const dataToCreate = permissions.map((p) => ({
        roleId,
        permissionId: p.id,
      }));

      if (dataToCreate.length > 0) {
        await this.prisma.rolePermission.createMany({
          data: dataToCreate,
          skipDuplicates: true,
        });
      }
    }

    const role = await this.findById(roleId);
    if (!role)
      throw new NotFoundException(
        `Rol con ID ${roleId} no encontrado después de actualizar permisos.`,
      );
    return role;
  }

  // --- CHECK IF ROLE IN USE ---
  async isRoleInUse(roleId: number): Promise<boolean> {
    const count = await this.prisma.user.count({ where: { roleId } });
    return count > 0;
  }
}
