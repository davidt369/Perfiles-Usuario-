import React from 'react';
import { View, ScrollView, Platform } from 'react-native';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: 'sm' | 'md' | 'lg';
  background?: 'default' | 'gradient' | 'glass';
  centered?: boolean;
  scrollable?: boolean;
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md', 
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-full'
};

const paddingClasses = {
  sm: Platform.OS === 'web' ? 16 : 12,
  md: Platform.OS === 'web' ? 24 : 16,
  lg: Platform.OS === 'web' ? 32 : 24,
};

const backgroundClasses = {
  default: 'bg-background',
  gradient: 'bg-gradient-to-br from-background via-secondary/10 to-primary/5',
  glass: 'glass'
};

export function ResponsiveLayout({
  children,
  maxWidth = 'md',
  padding = 'md',
  background = 'gradient',
  centered = true,
  scrollable = true
}: ResponsiveLayoutProps) {
  const containerStyle = {
    flexGrow: 1,
    ...(centered && { justifyContent: 'center' as const }),
    paddingHorizontal: paddingClasses[padding],
    paddingVertical: paddingClasses[padding],
    ...(Platform.OS === 'web' && { minHeight: '100vh' as any }),
  };

  const Container = scrollable ? ScrollView : View;
  
  const containerProps = scrollable 
    ? {
        className: `flex-1 ${backgroundClasses[background]}`,
        contentContainerStyle: containerStyle,
        showsVerticalScrollIndicator: false,
      }
    : {
        className: `flex-1 ${backgroundClasses[background]}`,
        style: containerStyle,
      };

  return (
    <Container {...containerProps}>
      <View className={`w-full ${maxWidthClasses[maxWidth]} mx-auto animate-fade-in`}>
        {children}
      </View>
    </Container>
  );
}

// Componente especializado para formularios
export function FormLayout({ children, title, subtitle }: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}) {
  return (
    <ResponsiveLayout maxWidth="md" background="gradient">
      <View className="space-y-8">
        {(title || subtitle) && (
          <View className="text-center space-y-4 animate-slide-up">
            <View className="items-center">
              <View className="w-16 h-16 bg-primary rounded-full items-center justify-center shadow-glow mb-4">
                <View className="text-2xl text-primary-foreground">👤</View>
              </View>
            </View>
            {title && (
              <View className="text-3xl font-bold text-foreground">{title}</View>
            )}
            {subtitle && (
              <View className="text-base text-muted-foreground max-w-sm mx-auto">
                {subtitle}
              </View>
            )}
          </View>
        )}
        <View className="animate-scale">
          {children}
        </View>
      </View>
    </ResponsiveLayout>
  );
}
