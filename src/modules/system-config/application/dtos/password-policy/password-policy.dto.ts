// modules/config/application/dtos/password-policy.dto.ts

export class PasswordPolicyDto {
  minLength: number;
  requireSpecial: boolean;
  requireNumber: boolean;
  requireUppercase: boolean;
  // Puedes añadir más si lo necesitas
}
