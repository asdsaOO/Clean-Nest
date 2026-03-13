import { Injectable } from '@nestjs/common';
import { hash, compare } from 'bcrypt';
// 🚨 Importar el puerto
import { IPasswordPort } from '../../domain/ports/password.port';

// CLAVE: IMPLEMENTAR LA INTERFAZ
@Injectable()
export class PasswordService implements IPasswordPort {
  private readonly SALT_ROUNDS = 10;

  async hashPassword(password: string): Promise<string> {
    return hash(password, this.SALT_ROUNDS);
  }

  async comparePassword(raw: string, hashed: string): Promise<boolean> {
    return compare(raw, hashed);
  }
}
