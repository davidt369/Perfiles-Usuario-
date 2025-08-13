import { create } from 'zustand';
import { User } from '../../domain/entities/User';
import { Profile } from '../../domain/entities/Profile';

interface AuthState {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isInitialized: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setProfile: (profile: Profile | null) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  updateProfile: (updates: Partial<Profile>) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isLoading: true,
  isInitialized: false,

  setUser: (user) => set({ user }),
  
  setProfile: (profile) => set({ profile }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setInitialized: (isInitialized) => set({ isInitialized }),
  
  updateProfile: (updates) => {
    const { profile } = get();
    if (profile) {
      const updatedProfile = profile.updateProfile(updates);
      set({ profile: updatedProfile });
    }
  },
  
  reset: () => {
    console.log('🔄 AuthStore: Resetting auth state...');
    
    // Clear all auth-related data
    set({
      user: null,
      profile: null,
      isLoading: false,
      isInitialized: true,
    });
    
    // Additional cleanup if needed
    if (typeof window !== 'undefined') {
      // Clear any potential localStorage auth data
      try {
        localStorage.removeItem('supabase.auth.token');
        localStorage.removeItem('sb-auth-token');
      } catch (e) {
        // Ignore errors in case localStorage is not available
      }
    }
    
    console.log('✅ AuthStore: Auth state reset completed');
  },
}));