// modules/users/user.module.ts

import { Global, Module } from '@nestjs/common';
import { UserController } from './infrastructure/controllers/user.controller';

// Repositorios
import { UserPrismaRepository } from './infrastructure/repositories/user.prisma.repository';

// Services
import { PasswordService } from './application/services/password.service';
import { PasswordPolicyService } from '../system-config/application/services/password-policy.service'; // 🔑 El servicio vive aquí

// Use cases
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
// ... (Otros Use Cases) ...
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case';
import { GetUserUseCase } from './application/use-cases/get-user.use-case';
import { ListUsersUseCase } from './application/use-cases/list-users.use-case';
import { GetProfileUseCase } from './application/use-cases/get-profile.use-case';
import { ToggleUserActiveUseCase } from './application/use-cases/toggle-user-active.use-case';
import { ResetPasswordUseCase } from './application/use-cases/reset-password.use-case';
import { ChangeOwnPasswordUseCase } from './application/use-cases/change-own-password.use-case';

import { SystemConfigModule } from '../system-config/system-config.module'; // 🔑 IMPORTAR CONFIG
import { RoleModule } from '../roles/role.module';

@Global()
@Module({
  imports: [
    SystemConfigModule, // 🔑 Importa GetPasswordPolicyUseCase
    RoleModule,
  ],
  controllers: [UserController],
  providers: [
    PasswordService,
    PasswordPolicyService, // 🔑 PROVEER el servicio localmente
    {
      provide: 'IPasswordPort',
      useClass: PasswordService,
    },
    {
      provide: 'IUserRepository',
      useClass: UserPrismaRepository,
    },
    CreateUserUseCase,
    UpdateUserUseCase,
    GetUserUseCase,
    ListUsersUseCase,
    GetProfileUseCase,
    ToggleUserActiveUseCase,
    ResetPasswordUseCase,
    ChangeOwnPasswordUseCase,
  ],
  exports: ['IUserRepository', 'IPasswordPort'],
})
export class UserModule {}
