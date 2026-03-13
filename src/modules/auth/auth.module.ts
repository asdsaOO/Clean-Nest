import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

// Modules
import { UserModule } from '../users/user.module';

// Infra
import { AuthController } from './infrastructure/controllers/auth.controller';
import { JwtStrategy } from '../../core/application/strategies/jwt.strategy';
import { RefreshTokenStrategy } from 'src/core/application/strategies/refresh-token.strategy';
import { LogService } from '../../core/application/services/log.service';
import { LogoutUseCase } from './application/use-cases/logout.use-case';
import { TokenService } from './application/services/token.service';
import { LoginUseCase } from './application/use-cases/login.use-case';
import { RefreshTokenUseCase } from './application/use-cases/refresh-token.use-case';
import { SystemConfigModule } from '../system-config/system-config.module';

// Application (Use Cases & Services)

const JWT_FALLBACK_SECRET = '2abfe41598fd02f84995e97f40f9123f';

@Module({
  imports: [
    UserModule, // Provee 'IUserRepository'
    ConfigModule,
    PassportModule,
    SystemConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET', JWT_FALLBACK_SECRET),
        signOptions: { expiresIn: '5m' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    // Herramientas
    JwtStrategy,
    RefreshTokenStrategy,
    LogService,
    TokenService,

    // Casos de Uso
    LoginUseCase,
    RefreshTokenUseCase,
    LogoutUseCase,
  ],
  exports: [JwtModule, LogService, TokenService],
})
export class AuthModule {}
