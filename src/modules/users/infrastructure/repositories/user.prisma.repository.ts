import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../core/infrastructure/prisma/prisma.service';
import {
  IUserRepository,
  UserAuthData,
} from '../../domain/repositories/user.repository';
import { UserEntity } from '../../domain/entities/user.entity';

@Injectable()
export class UserPrismaRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  // 1. findById LIMPIO: Siempre devuelve la entidad completa o null.
  async findById(id: number): Promise<UserEntity | null> {
    if (!id) return null;

    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { role: true }, // <--- opcional pero recomendado
    });

    return user ? new UserEntity(user) : null;
  }

  // 2. NUEVO MÉTODO OPTIMIZADO para el Guard y Perfil de Usuario
  async findUserAuthData(id: number): Promise<UserAuthData | null> {
    // 🚨 CORRECCIÓN: Si el ID no es válido, retornamos null inmediatamente.
    if (!id) {
      return null;
    }

    const user = await this.prisma.user.findUnique({
      where: { id },
      // Aquí sí usamos SELECT de Prisma para optimizar,
      // porque sabemos EXACTAMENTE qué necesitamos devolver.
      select: {
        id: true,
        isActive: true,
        // ✨ CAMPOS AÑADIDOS
        email: true,
        username: true,
        avatar: true,
        fullName: true, // Asegúrate de que el nombre del campo coincida con tu esquema Prisma
        // FIN CAMPOS AÑADIDOS
        lastActivityAt: true,
        role: {
          select: {
            id: true,
            name: true,
            permissions: {
              select: {
                permission: {
                  select: { code: true }, // Asumiendo relación many-to-many
                },
              },
            },
          },
        },
      },
    });

    if (!user) return null;

    // Mapeamos la respuesta extraña de Prisma a nuestra interfaz limpia 'UserAuthData'
    // Esto aplana la estructura si es necesario
    const permissions =
      user.role?.permissions.map((p) => p.permission.code) || [];

    // 🚨 CORRECCIÓN: Devolver los nuevos campos para cumplir con UserAuthData
    return {
      id: user.id,
      isActive: user.isActive,
      // ✨ ASIGNACIÓN DE CAMPOS
      email: user.email,
      username: user.username,
      fullName: user.fullName,
      avatar: user.avatar,
      lastActivityAt: user.lastActivityAt,
      role: user.role
        ? {
            id: user.role.id,
            name: user.role.name,
            permissions: permissions,
          }
        : null,
    };
  }

  // ... Resto de métodos (findByEmail, create, update) se mantienen igual ...

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    return user ? new UserEntity(user) : null;
  }

  async findAll(): Promise<UserEntity[]> {
    const users = await this.prisma.user.findMany({
      include: {
        role: true,
      },
    });

    return users.map((u) => new UserEntity(u));
  }

  async create(data: any): Promise<UserEntity> {
    const created = await this.prisma.user.create({ data });
    return new UserEntity(created);
  }

  async update(id: number, data: any): Promise<UserEntity> {
    const updated = await this.prisma.user.update({
      where: { id },
      data,
    });
    return new UserEntity(updated);
  }

  async toggleActive(id: number, isActive: boolean): Promise<UserEntity> {
    const updated = await this.prisma.user.update({
      where: { id },
      data: { isActive },
    });
    return new UserEntity(updated);
  }

  async updateLastActivity(userId: number, timestamp: Date): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        lastActivityAt: timestamp,
      },
    });
    // No necesitamos devolver nada
  }
  async incrementFailedAttempts(
    userId: number,
    maxAttempts: number,
  ): Promise<void> {
    // 1. Incrementar el contador
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        failedLoginAttempts: {
          increment: 1, // Usar operación atómica de Prisma
        },
      },
      select: {
        id: true,
        failedLoginAttempts: true,
        isActive: true,
      },
    });

    // 2. Verificar el límite y bloquear si es necesario (si maxAttempts > 0)
    if (
      maxAttempts > 0 &&
      user.failedLoginAttempts >= maxAttempts &&
      user.isActive
    ) {
      await this.prisma.user.update({
        where: { id: userId },
        data: {
          isActive: false, // BLOQUEO
        },
      });
    }
  }

  async resetFailedAttempts(userId: number): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        failedLoginAttempts: 0,
      },
    });
  }
}
