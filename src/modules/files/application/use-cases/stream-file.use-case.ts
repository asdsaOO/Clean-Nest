import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { createReadStream, existsSync } from 'fs';
import type { FileStoragePort } from '../../domain/ports/file-storage.port';
import { FILE_STORAGE_PORT } from '../../domain/token/file-storage.token';

@Injectable()
export class StreamFileUseCase {
  constructor(
    @Inject(FILE_STORAGE_PORT) private readonly storage: FileStoragePort,
  ) {}

  execute(path: string) {
    const fullPath = this.storage.getFullPath(path);

    if (!existsSync(fullPath)) {
      throw new NotFoundException('File not found');
    }

    return createReadStream(fullPath);
  }
}
