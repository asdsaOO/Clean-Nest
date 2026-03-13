import { Injectable } from '@nestjs/common';
import { FileStoragePort } from '../../domain/ports/file-storage.port';
import {
  createReadStream,
  createWriteStream,
  existsSync,
  mkdirSync,
  unlinkSync,
} from 'fs';

import { join } from 'path';

@Injectable()
export class LocalFileStorageService implements FileStoragePort {
  private basePath = join(process.cwd(), 'uploads');

  async save(file, context: string, refId: string): Promise<string> {
    const dir = join(this.basePath, context, refId);

    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }

    const finalPath = join(dir, file.filename);

    await new Promise<void>((resolve, reject) => {
      const readStream = createReadStream(file.path);
      const writeStream = createWriteStream(finalPath);

      readStream.on('error', reject);
      writeStream.on('error', reject);
      writeStream.on('finish', resolve);

      readStream.pipe(writeStream);
    });

    unlinkSync(file.path); // borra el temporal

    return `/files/${context}/${refId}/${file.filename}`;
  }

  getFullPath(path: string): string {
    return join(this.basePath, path.replace('/files/', ''));
  }
}
