import {
  Controller,
  Post,
  Get,
  UploadedFile,
  UseInterceptors,
  Param,
  Res,
  Body,
  Inject,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';

import { UploadFileUseCase } from '../../application/use-cases/upload-file.use-case';
import { StreamFileUseCase } from '../../application/use-cases/stream-file.use-case';
import { UploadFileDto } from '../../application/dtos/upload-file.dto';
import { multerConfig } from '../multer/multer.config';

import { ApiConsumes, ApiBody, ApiOperation } from '@nestjs/swagger';
import { lookup } from 'mime-types';
import { statSync } from 'fs';
import type { FileStoragePort } from '../../domain/ports/file-storage.port';
import { FILE_STORAGE_PORT } from '../../domain/token/file-storage.token';

@Controller('files')
export class FilesController {
  constructor(
    private readonly uploadUseCase: UploadFileUseCase,
    private readonly streamUseCase: StreamFileUseCase,
    @Inject(FILE_STORAGE_PORT) private readonly storage: FileStoragePort,
  ) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', multerConfig))
  @ApiOperation({ summary: 'Sube un archivo junto a su metadata.' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        context: {
          type: 'string',
          description: 'Contexto o módulo al que pertenece el archivo.',
          example: 'products',
        },
        refId: {
          type: 'string',
          description: 'ID de referencia del objeto.',
          example: 'a1b2c3d4e5f6',
        },
        file: {
          type: 'string',
          format: 'binary',
          description: 'Archivo a subir.',
        },
      },
      required: ['context', 'refId', 'file'], // Asegurar que sean requeridos
    },
  })
  upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UploadFileDto,
  ) {
    return this.uploadUseCase.execute(file, dto);
  }

  @Get(':context/:refId/:filename')
  @ApiOperation({ summary: 'Renderiza el archivo en su formato correcto' })
  stream(
    @Param('context') context: string,
    @Param('refId') refId: string,
    @Param('filename') filename: string,
    @Res() res: Response,
  ) {
    const virtualPath = `/files/${context}/${refId}/${filename}`;

    const fullPath = this.storage.getFullPath(virtualPath);

    const mimeType = lookup(fullPath) || 'application/octet-stream';
    const stat = statSync(fullPath);

    res.set({
      'Content-Type': mimeType,
      'Content-Length': stat.size,
      'Content-Disposition': 'inline',
    });

    const stream = this.streamUseCase.execute(virtualPath);
    stream.pipe(res);
  }
}
