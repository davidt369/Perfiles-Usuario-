import { AuthRepository } from '../repositories/AuthRepository';
import { User } from '../entities/User';
import { Profile } from '../entities/Profile';

export class SignInUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(
    email: string, 
    password: string
  ): Promise<{ user: User; profile: Profile }> {
    if (!email || !password) {
      throw new Error('Email y contraseña son requeridos');
    }

    if (!this.isValidEmail(email)) {
      throw new Error('Email inválido');
    }

    if (password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    return await this.authRepository.signIn(email, password);
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}