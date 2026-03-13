// src/application/dtos/upload-file.dto.ts

import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UploadFileDto {
  @ApiProperty({
    description: 'Contexto o módulo al que pertenece el archivo.',
    example: 'products',
  })
  @IsString()
  @IsNotEmpty()
  context: string;

  @ApiProperty({
    description: 'ID de referencia del objeto al que se adjunta el archivo.',
    example: 'a1b2c3d4e5f6',
  })
  @IsString()
  @IsNotEmpty()
  refId: string;
}
