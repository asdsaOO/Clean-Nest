import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IPermissionRepository } from '../../../core/domain/repositories/permission.repository';
import { PermissionEntity } from '../../../core/domain/entities/permission.entity';

@Injectable()
export class PermissionPrismaRepository implements IPermissionRepository {
  constructor(private readonly prisma: PrismaService) {}

  // --- CRUD Básico ---

  async findById(id: number): Promise<PermissionEntity | null> {
    const permission = await this.prisma.permission.findUnique({
      where: { id },
    });
    return permission ? new PermissionEntity(permission) : null;
  }

  async findAll(): Promise<PermissionEntity[]> {
    const permissions = await this.prisma.permission.findMany();
    return permissions.map((p) => new PermissionEntity(p));
  }

  async create(
    permission: Partial<PermissionEntity>,
  ): Promise<PermissionEntity> {
    // Limpiamos 'id' y las propiedades de navegación 'parent' y 'children' antes de enviarlas a Prisma.
    // Usamos 'as any' para permitir la desestructuración de campos que pueden no existir en la Entidad pura de Prisma.
    const { id, parent, children, ...data } = permission as any;

    const created = await this.prisma.permission.create({ data: data });
    return new PermissionEntity(created);
  }

  async update(
    id: number,
    data: Partial<PermissionEntity>,
  ): Promise<PermissionEntity> {
    // 💡 CORRECCIÓN: Limpiamos la data de entrada.
    // Extraemos 'id', 'parent' y 'children' (que son las propiedades que causan el error TS2322)
    const { id: _, parent, children, ...updateData } = data as any;

    const updated = await this.prisma.permission.update({
      where: { id },
      data: updateData, // Usamos la data limpia
    });
    return new PermissionEntity(updated);
  }

  // --- Método Específico: findTree() ---

  /**
   * Obtiene todos los permisos y los estructura en un formato de árbol (similar a PermissionTreeSerializer de Django).
   * Asume que los permisos tienen un campo 'parentCode' en el esquema de Prisma.
   */
  async findTree(): Promise<PermissionEntity[]> {
    const permissions = await this.prisma.permission.findMany({
      // Ordenamos por parentCode para asegurar la carga jerárquica
      orderBy: [{ parentCode: 'asc' }, { code: 'asc' }],
    });

    const entities = permissions.map((p) => new PermissionEntity(p));

    const map = new Map<string, PermissionEntity>();
    entities.forEach((entity) => map.set(entity.code, entity)); // Mapeamos por el código

    const tree: PermissionEntity[] = [];

    entities.forEach((entity) => {
      // 💡 AHORA USAMOS parentCode
      if (entity.parentCode && map.has(entity.parentCode)) {
        const parent = map.get(entity.parentCode)!;
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(entity);
      } else {
        tree.push(entity);
      }
    });
    return tree;
  }
}
