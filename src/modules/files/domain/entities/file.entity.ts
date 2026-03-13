export class FileEntity {
  constructor(
    public readonly path: string,
    public readonly filename: string,
    public readonly context: string,
    public readonly refId: string,
  ) {}
}
