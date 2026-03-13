export interface IPasswordPort {
  hashPassword(password: string): Promise<string>;

  comparePassword(raw: string, hashed: string): Promise<boolean>;
}
