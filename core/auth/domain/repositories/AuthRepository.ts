import { User } from '../entities/User';
import { Profile } from '../entities/Profile';

export interface AuthRepository {
  signIn(email: string, password: string): Promise<{ user: User; profile: Profile }>;
  signUp(email: string, password: string, fullName: string): Promise<void>;
  signOut(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
  getProfile(userId: string): Promise<Profile | null>;
  updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile>;
  onAuthStateChange(callback: (user: User | null) => void): () => void;
}