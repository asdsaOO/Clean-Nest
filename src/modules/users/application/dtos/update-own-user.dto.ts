import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

/**
 * DTO utilizado por el endpoint PATCH /users/me/data.
 * Permite al usuario actualizar sus propios datos de perfil.
 */
export class UpdateOwnProfileDto {
  @ApiProperty({
    example: 'Admin',
    description: 'Nombre completo del usuario.',
    required: false,
  })
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  fullName?: string;

  @ApiProperty({
    example: 'nuevo.email@dominio.com',
    description: 'Correo electrónico único del usuario.',
    required: false,
  })
  @IsEmail()
  @IsOptional()
  @IsNotEmpty()
  email?: string;

  @ApiProperty({
    example: 'nuevo_username',
    description: 'Nombre de usuario único.',
    required: false,
  })
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  username?: string;

  @ApiProperty({
    example: 'ruta/nueva-foto-avatar.jpg',
    description: 'URL o ruta de la foto de avatar del usuario.',
    required: false,
  })
  @IsString()
  @IsOptional()
  avatar?: string;
}
