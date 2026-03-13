// modules/auth/application/guards/refresh-token.guard.ts

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Este Guard usa la estrategia que configuramos en
// modules/auth/application/strategies/refresh-token.strategy.ts
@Injectable()
export class RefreshTokenGuard extends AuthGuard('jwt-refresh') {}
