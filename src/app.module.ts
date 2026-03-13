import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/users/user.module';
import { RoleModule } from './modules/roles/role.module';
import { LogModule } from './modules/logs/log.module';
import { FilesModule } from './modules/files/files.module';
import { SystemConfigModule } from './modules/system-config/system-config.module';
import { CoreModule } from './core/core.module';
import { JwtAuthGuard } from './core/application/guards/jwt-auth.guard';
import { PermissionsGuard } from './core/application/guards/permissions.guard';
import { AuditInterceptor } from './core/infrastructure/interceptors/audit.interceptor';
import { ActivityInterceptor } from './core/infrastructure/interceptors/activity.interceptor';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UserModule,
    RoleModule,
    AuthModule,
    LogModule,
    FilesModule,
    SystemConfigModule,
    CoreModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: AuditInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ActivityInterceptor, // 🔑 REGISTRO DEL INTERCEPTOR DE ACTIVIDAD
    },
  ],
})
export class AppModule { }
