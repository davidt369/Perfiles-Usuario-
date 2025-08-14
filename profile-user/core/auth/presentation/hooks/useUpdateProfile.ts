import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UpdateProfileUseCase } from '../../domain/use-cases/UpdateProfileUseCase';
import { SupabaseAuthRepository } from '../../infrastructure/repositories/SupabaseAuthRepository';
import { useAuthStore } from '../stores/useAuthStore';

const authRepository = new SupabaseAuthRepository();
const updateProfileUseCase = new UpdateProfileUseCase(authRepository);

export const useUpdateProfile = () => {
  const { user, updateProfile } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updates: {
      username?: string;
      fullName?: string;
      avatarUrl?: string;
    }) => {
      if (!user) throw new Error('No user logged in');
      return await updateProfileUseCase.execute(user.id, updates);
    },
    onSuccess: (updatedProfile) => {
      updateProfile({
        username: updatedProfile.username,
        fullName: updatedProfile.fullName,
        avatarUrl: updatedProfile.avatarUrl,
      });
      
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};