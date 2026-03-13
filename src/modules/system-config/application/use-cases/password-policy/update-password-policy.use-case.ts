// modules/config/application/use-cases/update-password-policy.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import type { ISystemConfigRepository } from '../../../domain/repositories/system-config.repository';
import { UpdatePasswordPolicyDto } from '../../dtos/password-policy/update-password-policy.dto';

const POLICY_KEYS = {
  minLength: 'password_policy_min_length',
  requireSpecial: 'password_policy_require_special',
  requireNumber: 'password_policy_require_number',
  requireUppercase: 'password_policy_require_uppercase',
};

@Injectable()
export class UpdatePasswordPolicyUseCase {
  constructor(
    @Inject('ISystemConfigRepository')
    private readonly configRepository: ISystemConfigRepository,
  ) {}

  async execute(dto: UpdatePasswordPolicyDto): Promise<void> {
    const promises: Promise<any>[] = [];

    // Iteramos sobre las propiedades del DTO para actualizar la DB
    for (const key in dto) {
      if (key in POLICY_KEYS) {
        const dbKey = POLICY_KEYS[key as keyof typeof POLICY_KEYS];
        const value = String(dto[key as keyof UpdatePasswordPolicyDto]);
        const type =
          typeof dto[key as keyof UpdatePasswordPolicyDto] === 'number'
            ? 'number'
            : 'boolean';

        promises.push(this.configRepository.updateConfig(dbKey, value, type));
      }
    }

    await Promise.all(promises);
  }
}
