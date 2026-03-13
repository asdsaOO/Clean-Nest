import { SetMetadata } from '@nestjs/common';

// 💡 CLAVE: Nombre de la metadata que usaremos en el Guard
export const REQUIRED_PERMISSIONS_KEY = 'requiredPermissions';

/**
 * Decorador para marcar las rutas con los permisos necesarios.
 * @param permissions Un código de permiso (string) o un array de códigos.
 * Ej: @RequirePermissions('ver_usuarios')
 * Ej: @RequirePermissions(['crear_usuarios', 'ver_usuarios'])
 */
export const RequirePermissions = (...permissions: string[]) =>
  SetMetadata(REQUIRED_PERMISSIONS_KEY, permissions);
