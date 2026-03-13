import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { LogService } from 'src/core/application/services/log.service';

@Injectable()
export class LogoutUseCase {
  constructor(private readonly logService: LogService) {}

  async execute(userId: number | null, req: Request) {
    if (userId) {
      await this.logService.logAction(userId, 'Logout exitoso', req);
    }
    // Aquí podrías añadir lógica para invalidar el token en Redis si lo tuvieras en el futuro
  }
}
