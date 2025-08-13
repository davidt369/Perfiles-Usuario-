import { useState } from 'react';
import { SignInUseCase } from '../../domain/use-cases/SignInUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();
const signInUseCase = new SignInUseCase(authRepository);

export const useSignIn = () => {
  const { setUser, setProfile, setLoading } = useAuthStore();
  const [isPending, setIsPending] = useState(false);

  const mutateAsync = async ({ email, password }: { email: string; password: string }) => {
    setIsPending(true);
    setLoading(true);
    
    try {
      const result = await signInUseCase.execute(email, password);
      setUser(result.user);
      setProfile(result.profile);
      setLoading(false);
      setIsPending(false);
      return result;
    } catch (error) {
      setLoading(false);
      setIsPending(false);
      throw error;
    }
  };

  return {
    mutateAsync,
    isPending,
  };
};
