import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { UploadFileDto } from '../dtos/upload-file.dto';
import type { FileStoragePort } from '../../domain/ports/file-storage.port';
import { FILE_STORAGE_PORT } from '../../domain/token/file-storage.token';

@Injectable()
export class UploadFileUseCase {
  constructor(
    @Inject(FILE_STORAGE_PORT) private readonly storage: FileStoragePort,
  ) {}

  async execute(file: Express.Multer.File, dto: UploadFileDto) {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    const path = await this.storage.save(file, dto.context, dto.refId);

    return {
      url: path,
      filename: file.originalname,
    };
  }
}
