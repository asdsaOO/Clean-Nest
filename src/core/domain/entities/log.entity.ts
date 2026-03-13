// core/domain/entities/log.entity.ts

export class LogEntity {
  id: number;
  userId: number | null;
  action: string;
  method: string | null;
  path: string | null;
  ip: string | null;
  extra: any;
  createdAt: Date;

  user?: {
    id: number;
    email: string;
    fullName: string | null;
  } | null;

  constructor(partial: Partial<LogEntity>) {
    Object.assign(this, partial);
  }
}
