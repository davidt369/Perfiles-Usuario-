import { useState } from 'react';
import { router } from 'expo-router';
import { SignOutUseCase } from '../../domain/use-cases/SignOutUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();
const signOutUseCase = new SignOutUseCase(authRepository);

export const useSignOut = () => {
  const { reset } = useAuthStore();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutateAsync = async () => {
    console.log('🔄 useSignOut: Starting sign out process...');
    
    if (isPending) {
      console.log('⚠️ useSignOut: Already in progress, ignoring...');
      return Promise.reject(new Error('Ya se está cerrando la sesión'));
    }
    
    setIsPending(true);
    setError(null);
    
    try {
      console.log('🔄 useSignOut: Executing sign out use case...');
      await signOutUseCase.execute();
      console.log('✅ useSignOut: Sign out use case completed');
      
      // Resetear el store de autenticación
      console.log('🔄 useSignOut: Resetting auth store...');
      reset();
      console.log('✅ useSignOut: Auth store reset completed');
      
      // Navigate to home
      console.log('🔄 useSignOut: Navigating to home...');
      router.replace('/');
      console.log('✅ useSignOut: Navigation completed');
      
      setIsPending(false);
      console.log('✅ useSignOut: Process completed successfully');
      return Promise.resolve();
    } catch (error: any) {
      console.error('❌ useSignOut: Sign out failed:', error);
      const errorMessage = error.message || 'Error al cerrar sesión';
      setError(errorMessage);
      setIsPending(false);
      throw new Error(errorMessage);
    }
  };

  return {
    mutateAsync,
    isPending,
    error,
  };
};
