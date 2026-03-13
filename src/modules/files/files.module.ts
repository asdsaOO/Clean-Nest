import { Module } from '@nestjs/common';
import { FilesController } from './infrastructure/controllers/files.controller';
import { UploadFileUseCase } from './application/use-cases/upload-file.use-case';
import { StreamFileUseCase } from './application/use-cases/stream-file.use-case';
import { LocalFileStorageService } from './infrastructure/storage/local-file-storage.service';
import { FILE_STORAGE_PORT } from './domain/token/file-storage.token';

@Module({
  controllers: [FilesController],
  providers: [
    UploadFileUseCase,
    StreamFileUseCase,
    {
      provide: FILE_STORAGE_PORT,
      useClass: LocalFileStorageService,
    },
  ],
})
export class FilesModule {}
