import { useMutation } from '@tanstack/react-query';
import { SignUpUseCase } from '../../domain/use-cases/SignUpUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';

const authRepository = new SupabaseAuthRepository();
const signUpUseCase = new SignUpUseCase(authRepository);

export const useSignUp = () => {
  return useMutation({
    mutationFn: async ({ 
      email, 
      password, 
      fullName 
    }: { 
      email: string; 
      password: string; 
      fullName: string; 
    }) => {
      return await signUpUseCase.execute(email, password, fullName);
    },
  });
};