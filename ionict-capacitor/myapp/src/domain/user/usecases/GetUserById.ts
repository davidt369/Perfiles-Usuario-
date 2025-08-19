import { User } from '../entities/User';
import { UserRepository } from '../repositories/UserRepository';

export class GetUserById {
  constructor(private userRepository: UserRepository) {}

  async execute(id: string): Promise<User | null> {
    // Simulamos un pequeño delay para realismo
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.userRepository.getUserById(id);
  }
}
