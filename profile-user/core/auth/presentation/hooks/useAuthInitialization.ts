import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();

export const useAuthInitialization = () => {
  const { setUser, setProfile, setLoading, setInitialized, reset } = useAuthStore();

  // Query para obtener el usuario actual
  const { data: user, isLoading } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => authRepository.getCurrentUser(),
    staleTime: Infinity,
  });

  // Query para obtener el perfil (solo si hay usuario)
  const { data: profile } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: () => user ? authRepository.getProfile(user.id) : null,
    enabled: !!user,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Efecto para actualizar el store
  useEffect(() => {
    setUser(user || null);
    setProfile(profile || null);
    setLoading(isLoading);
    
    if (!isLoading) {
      setInitialized(true);
    }
  }, [user, profile, isLoading, setUser, setProfile, setLoading, setInitialized]);

  // Listener de cambios de autenticación
  useEffect(() => {
    const unsubscribe = authRepository.onAuthStateChange(async (user) => {
      if (user) {
        setUser(user);
        const profile = await authRepository.getProfile(user.id);
        setProfile(profile);
      } else {
        reset();
      }
    });

    return unsubscribe;
  }, [setUser, setProfile, reset]);
};
