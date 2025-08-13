import { AuthRepository } from '../repositories/AuthRepository';
import { Profile } from '../entities/Profile';

export class UpdateProfileUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(
    userId: string,
    updates: {
      username?: string;
      fullName?: string;
      avatarUrl?: string;
    }
  ): Promise<Profile> {
    if (updates.username && updates.username.length < 3) {
      throw new Error('El nombre de usuario debe tener al menos 3 caracteres');
    }

    if (updates.fullName && updates.fullName.length < 2) {
      throw new Error('El nombre debe tener al menos 2 caracteres');
    }

    return await this.authRepository.updateProfile(userId, updates);
  }
}