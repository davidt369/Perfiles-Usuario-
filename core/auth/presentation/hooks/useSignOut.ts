import { useMutation } from '@tanstack/react-query';
import { SignOutUseCase } from '../../domain/use-cases/SignOutUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();
const signOutUseCase = new SignOutUseCase(authRepository);

export const useSignOut = () => {
  const { reset } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      return await signOutUseCase.execute();
    },
    onSuccess: () => {
      reset();
    },
  });
};