import { useState } from 'react';
import { UpdateProfileUseCase } from '../../domain/use-cases/UpdateProfileUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();
const updateProfileUseCase = new UpdateProfileUseCase(authRepository);

export const useUpdateProfile = () => {
  const { user, updateProfile } = useAuthStore();
  const [isPending, setIsPending] = useState(false);

  const mutateAsync = async (updates: {
    username?: string;
    fullName?: string;
    avatarUrl?: string;
  }) => {
    if (!user) throw new Error('No user logged in');
    
    setIsPending(true);
    try {
      const updatedProfile = await updateProfileUseCase.execute(user.id, updates);
      updateProfile({
        username: updatedProfile.username,
        fullName: updatedProfile.fullName,
        avatarUrl: updatedProfile.avatarUrl,
      });
      setIsPending(false);
      return updatedProfile;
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
