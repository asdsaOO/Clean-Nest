import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  UseGuards,
  UnauthorizedException,
  Req,
  BadRequestException,
  Patch,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express'; // Importar el tipo base de Express

// DTOs
import { CreateUserDto } from '../../application/dtos/create-user.dto';
import { UpdateUserDto } from '../../application/dtos/update-user.dto';

// Guards & Decorators
import { PermissionsGuard } from 'src/core/application/guards/permissions.guard';
import { RequirePermissions } from 'src/core/application/decorators/permissions.decorator';
import { JwtAuthGuard } from 'src/core/application/guards/jwt-auth.guard';
import { Audit } from 'src/core/application/decorators/audit.decorator';

// Use Cases
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { UpdateUserUseCase } from '../../application/use-cases/update-user.use-case';
import { GetUserUseCase } from '../../application/use-cases/get-user.use-case';
import { ListUsersUseCase } from '../../application/use-cases/list-users.use-case';
import { GetProfileUseCase } from '../../application/use-cases/get-profile.use-case';
import { ToggleUserActiveUseCase } from '../../application/use-cases/toggle-user-active.use-case';
import { ChangeOwnPasswordUseCase } from '../../application/use-cases/change-own-password.use-case';
import { ResetPasswordUseCase } from '../../application/use-cases/reset-password.use-case';
import { ChangePasswordDto } from '../../application/dtos/change-password.dto';
import { ResetPasswordDto } from '../../application/dtos/reset-password.dto';

// --- INTERFACES PARA CORREGIR EL TIPADO DE req.user ---

// 🚨 Ajuste de la Interfaz: Aceptamos string o number para mayor robustez
interface JwtPayload {
  id: number | string;
  email: string;
  // Añade otros campos si los necesitas
}

// Interfaz que extiende la Request de Express con nuestro objeto 'user' tipado
interface RequestWithUser extends Request {
  user: JwtPayload;
}
// -----------------------------------------------------

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
    private readonly getProfileUseCase: GetProfileUseCase,
    private readonly changeOwnPasswordUseCase: ChangeOwnPasswordUseCase,
    private readonly resetPasswordUseCase: ResetPasswordUseCase,
    private readonly toggleUserActiveUseCase: ToggleUserActiveUseCase,
  ) {}

  // --- ENDPOINT DE PERFIL CORREGIDO ---
  @Get('me')
  async getProfile(@Req() req: RequestWithUser) {
    const userId = Number(req.user?.id);
    if (!req.user || !req.user.id) {
      throw new UnauthorizedException('Usuario no autenticado o ID faltante.');
    }
    if (isNaN(userId) || userId <= 0) {
      throw new UnauthorizedException('ID de usuario inválido en el token.');
    }
    return this.getProfileUseCase.execute(userId);
  }

  @Get()
  @RequirePermissions('ver_usuarios')
  @Audit('Listar usuarios')
  findAll() {
    return this.listUsersUseCase.execute();
  }

  @Get(':id')
  @RequirePermissions('ver_usuarios')
  @Audit('Listar usuario por ID')
  findOne(@Param('id') id: string) {
    return this.getUserUseCase.execute(+id);
  }

  @Post()
  @RequirePermissions('crear_usuarios')
  @Audit('Crear Usuario')
  async create(@Body() createUserDto: CreateUserDto) {
    return this.createUserUseCase.execute(createUserDto);
  }

  @Patch(':id')
  @RequirePermissions('editar_usuarios')
  @Audit('Actualizar Usuario (sin contraseña)')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.updateUserUseCase.execute(+id, updateUserDto);
  }

  @Patch(':id/toggle')
  @RequirePermissions('editar_usuarios')
  @Audit('Cambiar Estado Activo de Usuario')
  async toggleActive(@Param('id') id: string, @Req() req: RequestWithUser) {
    const currentUserId = Number(req.user?.id);
    return this.toggleUserActiveUseCase.execute(+id, currentUserId);
  }

  @Patch('me/password')
  @Audit('Cambio de Contraseña Propio')
  async changeOwnPassword(
    @Req() req: RequestWithUser,
    @Body() changePasswordDto: ChangePasswordDto,
  ) {
    const userId = Number(req.user?.id);
    if (isNaN(userId)) {
      throw new UnauthorizedException('Token de usuario no válido.');
    }
    return this.changeOwnPasswordUseCase.execute(userId, changePasswordDto);
  }

  @Patch('me/data')
  @Audit('Actualización de Datos Propios de Usuario')
  async changeOwn(
    @Req() req: RequestWithUser,
    @Body() updateUser: UpdateUserDto,
  ) {
    const userId = Number(req.user?.id);
    if (isNaN(userId)) {
      throw new UnauthorizedException('Token de usuario no válido.');
    }
    return this.updateUserUseCase.execute(userId, updateUser);
  }

  @Patch(':id/password')
  @RequirePermissions('cambiar_clave_usuarios')
  @Audit('Reseteo de Contraseña de Usuario por Admin')
  async resetPassword(
    @Param('id') id: string,
    @Body() resetPasswordDto: ResetPasswordDto,
  ) {
    // El administrador resetea la contraseña del usuario con ID 'id'
    return this.resetPasswordUseCase.execute(+id, resetPasswordDto);
  }
}
