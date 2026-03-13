// modules/system-config/application/dtos/inactivity-policy/update-inactivity-policy.dto.ts

import { IsInt, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

const MIN_SECONDS = 3 * 60; // 180 segundos = 3 minutos

export class UpdateInactivityPolicyDto {
  @ApiProperty({
    example: 900,
    description: 'Tiempo máximo de inactividad en segundos.',
  }) // 900s = 15m
  @IsInt({ message: 'El tiempo debe ser un número entero.' })
  @Min(MIN_SECONDS, {
    message: `El mínimo de inactividad debe ser ${MIN_SECONDS} segundos (3 minutos).`,
  })
  @IsNotEmpty({ message: 'El tiempo de inactividad es requerido.' })
  inactivityTimeoutSeconds: number;
}
