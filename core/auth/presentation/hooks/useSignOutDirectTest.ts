import { useState } from 'react';
import { useRouter } from 'expo-router';
import { SignOutUseCase } from '../../domain/use-cases/SignOutUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();
const signOutUseCase = new SignOutUseCase(authRepository);

/**
 * Hook alternativo para el cierre de sesión para pruebas
 */
export const useSignOutDirectTest = () => {
  const router = useRouter();
  const { reset } = useAuthStore();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutateAsync = async () => {
    console.log('🔄 useSignOutDirectTest: Starting sign out process...');
    console.log('🔄 useSignOutDirectTest: Current isPending state:', isPending);
    
    if (isPending) {
      console.log('⚠️ useSignOutDirectTest: Already in progress, ignoring...');
      return Promise.reject(new Error('Ya se está cerrando la sesión'));
    }
    
    setIsPending(true);
    setError(null);
    
    try {
      console.log('🔄 useSignOutDirectTest: Calling signOut on Supabase directly...');
      await signOutUseCase.execute();
      console.log('✅ useSignOutDirectTest: Supabase sign out completed');
      
      // Reset auth store state immediately
      console.log('🔄 useSignOutDirectTest: Resetting auth store...');
      reset();
      console.log('✅ useSignOutDirectTest: Auth store reset completed');
      
      // Navigate to home immediately and ensure we don't stay pending
      console.log('🔄 useSignOutDirectTest: Navigating to home...');
      
      // Use replace to ensure the user can't go back to authenticated screens
      router.replace('/');
      console.log('✅ useSignOutDirectTest: Navigation completed');
      
      setIsPending(false);
      console.log('✅ useSignOutDirectTest: Process completed successfully');
      return Promise.resolve();
    } catch (error: any) {
      console.error('❌ useSignOutDirectTest: Sign out failed:', error);
      const errorMessage = error.message || 'Error al cerrar sesión';
      setError(errorMessage);
      setIsPending(false);
      console.log('❌ useSignOutDirectTest: Error state set, throwing error');
      throw new Error(errorMessage);
    }
  };

  return {
    mutateAsync,
    isPending,
    error,
  };
};
