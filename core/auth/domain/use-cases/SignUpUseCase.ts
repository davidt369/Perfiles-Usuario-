import { AuthRepository } from '../repositories/AuthRepository';

export class SignUpUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(
    email: string, 
    password: string, 
    fullName: string
  ): Promise<void> {
    if (!email || !password || !fullName) {
      throw new Error('Todos los campos son requeridos');
    }

    if (!this.isValidEmail(email)) {
      throw new Error('Email inválido');
    }

    if (password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    if (fullName.length < 2) {
      throw new Error('El nombre debe tener al menos 2 caracteres');
    }

    return await this.authRepository.signUp(email, password, fullName);
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}