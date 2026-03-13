import { Readable } from 'stream';

export interface FileStoragePort {
  save(
    file: Express.Multer.File,
    context: string,
    refId: string,
  ): Promise<string>;

  getFullPath(path: string): string;
}
