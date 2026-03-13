// modules/config/application/dtos/update-password-policy.dto.ts

import { IsInt, IsBoolean, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePasswordPolicyDto {
  @ApiProperty({ example: 8, description: 'Longitud mínima de la contraseña.' })
  @IsInt()
  @Min(4) // Mínimo razonable
  @IsNotEmpty()
  minLength: number;

  @ApiProperty({
    example: true,
    description: 'Requiere al menos un caracter especial.',
  })
  @IsBoolean()
  @IsNotEmpty()
  requireSpecial: boolean;

  @ApiProperty({ example: true, description: 'Requiere al menos un número.' })
  @IsBoolean()
  @IsNotEmpty()
  requireNumber: boolean;

  @ApiProperty({
    example: true,
    description: 'Requiere al menos una mayúscula.',
  })
  @IsBoolean()
  @IsNotEmpty()
  requireUppercase: boolean;
}
