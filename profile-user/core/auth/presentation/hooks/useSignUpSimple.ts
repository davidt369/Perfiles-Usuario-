import { useState } from 'react';
import { SignUpUseCase } from '../../domain/use-cases/SignUpUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';

const authRepository = new SupabaseAuthRepository();
const signUpUseCase = new SignUpUseCase(authRepository);

export const useSignUp = () => {
  const [isPending, setIsPending] = useState(false);

  const mutateAsync = async ({ 
    email, 
    password, 
    fullName 
  }: { 
    email: string; 
    password: string; 
    fullName: string; 
  }) => {
    setIsPending(true);
    try {
      const result = await signUpUseCase.execute(email, password, fullName);
      setIsPending(false);
      return result;
    } catch (error) {
      setIsPending(false);
      throw error;
    }
  };

  return {
    mutateAsync,
    isPending,
  };
};
