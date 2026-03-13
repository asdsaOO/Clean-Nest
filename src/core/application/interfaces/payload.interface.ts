// modules/auth/interfaces/payload.interface.ts
export interface Payload {
  email: string;
  sub: string | number; // User ID
  roleId?: number | null;
}
