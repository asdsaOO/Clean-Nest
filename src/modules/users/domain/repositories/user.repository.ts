import { UserEntity } from '../entities/user.entity';

// 1. Definimos una interfaz ligera SOLO para lo que necesita el Guard/Auth
// Esto NO es una entidad, es un DTO de lectura (Read Model)
export interface UserAuthData {
  id: number;
  email: string;
  username: string;
  fullName: string | null;
  isActive: boolean;
  avatar: string | null;
  lastActivityAt: Date;
  role: {
    id: number;
    name: string;
    permissions: string[]; // Lista de códigos de permisos (strings)
  } | null;
}

export interface IUserRepository {
  // Método estándar para Use Cases (CRUD)
  findAll(): Promise<UserEntity[]>;
  findById(id: number): Promise<UserEntity | null>;
  findByEmail(email: string): Promise<UserEntity | null>;

  create(user: Partial<UserEntity>): Promise<UserEntity>;
  update(id: number, user: Partial<UserEntity>): Promise<UserEntity>;

  findUserAuthData(id: number): Promise<UserAuthData | null>;
  toggleActive(id: number, isActive: boolean): Promise<UserEntity>;
  updateLastActivity(userId: number, timestamp: Date): Promise<void>;
  incrementFailedAttempts(userId: number, maxAttempts: number): Promise<void>;

  resetFailedAttempts(userId: number): Promise<void>;
}
