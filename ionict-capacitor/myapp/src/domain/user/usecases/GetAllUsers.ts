import { User } from '../entities/User';
import { UserRepository } from '../repositories/UserRepository';

export class GetAllUsers {
  constructor(private userRepository: UserRepository) {}

  async execute(): Promise<User[]> {
    // Simulamos un pequeño delay para realismo
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.userRepository.getAllUsers();
  }
}
