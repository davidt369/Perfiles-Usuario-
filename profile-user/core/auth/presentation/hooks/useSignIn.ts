import { useMutation } from '@tanstack/react-query';
import { SignInUseCase } from '../../domain/use-cases/SignInUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();
const signInUseCase = new SignInUseCase(authRepository);

export const useSignIn = () => {
  const { setUser, setProfile, setLoading } = useAuthStore();

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      return await signInUseCase.execute(email, password);
    },
    onMutate: () => {
      setLoading(true);
    },
    onSuccess: ({ user, profile }) => {
      setUser(user);
      setProfile(profile);
      setLoading(false);
    },
    onError: () => {
      setLoading(false);
    },
  });
};