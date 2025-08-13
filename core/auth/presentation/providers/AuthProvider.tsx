import React from 'react';
import { useAuthInitialization } from '../hooks/useAuthInitializationSimple';

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  useAuthInitialization();
  
  return <>{children}</>;
};
