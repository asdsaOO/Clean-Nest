import { IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateLoginAttemptsDto {
  @ApiProperty({
    description:
      'Máximo de intentos fallidos antes de desactivar la cuenta (0 = Ilimitado)',
    example: 5,
  })
  @IsInt()
  @Min(0)
  maxAttempts: number;
}
