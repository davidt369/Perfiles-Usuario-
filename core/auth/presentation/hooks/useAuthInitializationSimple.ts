import { useEffect, useState } from 'react';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();

export const useAuthInitialization = () => {
  const { setUser, setProfile, setLoading, setInitialized, reset } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const initializeAuth = async () => {
      try {
        console.log('🔄 Auth initialization: Starting...');
        const user = await authRepository.getCurrentUser();
        
        if (!isMounted) return;
        
        if (user) {
          console.log('✅ Auth initialization: User found:', user.id);
          setUser(user);
          const profile = await authRepository.getProfile(user.id);
          
          if (!isMounted) return;
          
          setProfile(profile);
          console.log('✅ Auth initialization: Profile loaded');
        } else {
          console.log('ℹ️ Auth initialization: No user found, resetting state');
          reset();
        }
      } catch (error) {
        console.error('❌ Auth initialization: Error:', error);
        if (isMounted) {
          reset();
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setLoading(false);
          setInitialized(true);
          console.log('✅ Auth initialization: Completed');
        }
      }
    };

    initializeAuth();

    // Listener de cambios de autenticación
    const unsubscribe = authRepository.onAuthStateChange(async (user) => {
      if (!isMounted) return;
      
      console.log('🔄 Auth state change:', user ? `User ${user.id}` : 'No user');
      
      if (user) {
        setUser(user);
        try {
          const profile = await authRepository.getProfile(user.id);
          if (isMounted) {
            setProfile(profile);
            console.log('✅ Auth state change: Profile updated');
          }
        } catch (error) {
          console.error('❌ Auth state change: Error loading profile:', error);
          if (isMounted) {
            setProfile(null);
          }
        }
      } else {
        console.log('🔄 Auth state change: Clearing user data');
        reset();
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [setUser, setProfile, setLoading, setInitialized, reset]);
};
