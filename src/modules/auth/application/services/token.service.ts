import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Payload } from '../../../../core/application/interfaces/payload.interface'; // Ajusta la ruta si es necesario

@Injectable()
export class TokenService {
  constructor(private readonly jwtService: JwtService) {}

  generateAccessToken(payload: Payload): string {
    return this.jwtService.sign(payload, { expiresIn: '5m' });
  }

  generateRefreshToken(payload: Payload): string {
    return this.jwtService.sign(payload, { expiresIn: '1d' });
  }

  verifyToken(token: string): Payload {
    return this.jwtService.verify(token);
  }
}
