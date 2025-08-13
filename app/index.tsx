import * as React from 'react';
import { View, Platform, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Button } from '~/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Text } from '~/components/ui/text';
import { ResponsiveLayout } from '~/components/ui/responsive-layout';
import { useAuthStore } from '~/core/auth/presentation/stores/useAuthStore';
import { 
  User, 
  Lock, 
  Zap, 
  Palette, 
  Shield, 
  Smartphone, 
  CheckCircle, 
  Sparkles, 
  Heart,
  RefreshCw,
  UserPlus
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const isTablet = width > 768;

export default function Screen() {
  const { user, isLoading, isInitialized } = useAuthStore();

  React.useEffect(() => {
    if (isInitialized && !isLoading) {
      if (user) {
        router.replace('./profile/');
      }
    }
  }, [user, isLoading, isInitialized]);

  if (!isInitialized || isLoading) {
    return (
      <View className='flex-1 justify-center items-center bg-gradient-to-br from-primary/10 to-secondary/10'>
        <View className="items-center space-y-6 animate-fade-in">
          <View className="w-20 h-20 bg-primary rounded-full items-center justify-center shadow-glow animate-scale">
            <RefreshCw size={40} className="text-primary-foreground animate-spin" color="hsl(var(--primary-foreground))" />
          </View>
          <View className="text-center space-y-2">
            <Text className="text-2xl font-bold text-foreground">ProfileApp</Text>
            <Text className="text-base text-muted-foreground animate-pulse">
              Inicializando aplicación...
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <ResponsiveLayout 
      maxWidth={isTablet ? 'xl' : 'lg'} 
      background="gradient"
      centered={true}
    >
      <View className="space-y-12">
        {/* Hero Section */}
        <View className="text-center space-y-8 animate-slide-up">
          {/* Logo with animation */}
          <View className="items-center space-y-6">
            <View className="relative">
              <View className="w-28 h-28 bg-primary rounded-full items-center justify-center shadow-glow animate-scale">
                <User size={48} className="text-primary-foreground" color="hsl(var(--primary-foreground))" />
              </View>
              {/* Decorative rings */}
              <View className="absolute -top-2 -left-2 border-2 border-primary/20 rounded-full animate-pulse" style={{ width: 128, height: 128 }} />
              <View className="absolute -top-4 -left-4 border border-primary/10 rounded-full animate-pulse" style={{ width: 144, height: 144, animationDelay: '0.5s' }} />
            </View>
            
            <View className="text-center space-y-3">
              <Text className="text-5xl font-black text-foreground bg-gradient-to-r from-primary to-accent bg-clip-text">
                ProfileApp
              </Text>
              <Text className="text-xl text-muted-foreground font-medium max-w-md mx-auto">
                Tu plataforma personal para gestionar perfiles de forma elegante y segura
              </Text>
            </View>
          </View>

          {/* Stats or badges */}
          <View className="flex-row justify-center space-x-8 pt-4">
            <View className="items-center">
              <Lock size={24} className="text-primary" color="hsl(var(--primary))" />
              <Text className="text-xs text-muted-foreground font-medium">Seguro</Text>
            </View>
            <View className="items-center">
              <Zap size={24} className="text-primary" color="hsl(var(--primary))" />
              <Text className="text-xs text-muted-foreground font-medium">Rápido</Text>
            </View>
            <View className="items-center">
              <Palette size={24} className="text-primary" color="hsl(var(--primary))" />
              <Text className="text-xs text-muted-foreground font-medium">Moderno</Text>
            </View>
          </View>
        </View>

        {/* Main Action Card */}
        <Card className='w-full shadow-soft glass border-0 animate-fade-in' style={{ animationDelay: '0.2s' }}>
          <CardHeader className='text-center pb-6'>
            <CardTitle className='text-2xl font-bold text-foreground flex-row items-center justify-center'>
              ¡Comienza tu experiencia! <Sparkles size={20} className="text-primary ml-1" color="hsl(var(--primary))" />
            </CardTitle>
            <CardDescription className='text-base text-muted-foreground leading-relaxed'>
              Únete a miles de usuarios que ya confían en ProfileApp para gestionar su información personal
            </CardDescription>
          </CardHeader>
          
          <CardContent className='space-y-6 px-6 pb-8'>
            {/* Quick demo stats */}
            <View className="bg-secondary/20 rounded-xl p-4 border border-border/50">
              <View className="flex-row justify-between items-center">
                <View className="flex-1 text-center">
                  <Text className="text-lg font-bold text-foreground">1K+</Text>
                  <Text className="text-xs text-muted-foreground">Usuarios</Text>
                </View>
                <View className="w-px h-8 bg-border" />
                <View className="flex-1 text-center">
                  <Text className="text-lg font-bold text-foreground">99.9%</Text>
                  <Text className="text-xs text-muted-foreground">Uptime</Text>
                </View>
                <View className="w-px h-8 bg-border" />
                <View className="flex-1 text-center">
                  <Text className="text-lg font-bold text-foreground">24/7</Text>
                  <Text className="text-xs text-muted-foreground">Soporte</Text>
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <View className="space-y-4">
              <Button
                onPress={() => router.push('./auth/register')}
                className='w-full h-14 gradient-primary shadow-glow'
                leftIcon={<UserPlus size={16} color="hsl(var(--primary-foreground))" />}
              >
                <Text className="text-base font-bold text-primary-foreground">
                  Crear Cuenta Gratis
                </Text>
              </Button>
              
              <Button
                variant='outline'
                onPress={() => router.push('./auth/login')}
                className='w-full h-14 border-2 border-primary/20 bg-background/50 backdrop-blur-sm'
                leftIcon={<Lock size={16} color="hsl(var(--primary))" />}
              >
                <Text className="text-base font-bold text-primary">
                  Ya tengo cuenta
                </Text>
              </Button>
            </View>

            {/* Social proof */}
            <View className="pt-4 border-t border-border/30">
              <View className="flex-row items-center justify-center space-x-3">
                <View className="flex-row items-center">
                  <CheckCircle size={10} color="hsl(var(--muted-foreground))" />
                  <Text className="text-xs text-muted-foreground ml-1">Sin spam</Text>
                </View>
                <View className="flex-row items-center">
                  <CheckCircle size={10} color="hsl(var(--muted-foreground))" />
                  <Text className="text-xs text-muted-foreground ml-1">Datos seguros</Text>
                </View>
                <View className="flex-row items-center">
                  <CheckCircle size={10} color="hsl(var(--muted-foreground))" />
                  <Text className="text-xs text-muted-foreground ml-1">Cancelación gratuita</Text>
                </View>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <View className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {/* Feature 1 */}
          <Card className="shadow-soft glass border-0 hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6 text-center space-y-4">
              <View className="w-12 h-12 bg-primary/10 rounded-full items-center justify-center mx-auto">
                <Shield size={24} className="text-primary" color="hsl(var(--primary))" />
              </View>
              <View className="space-y-2">
                <Text className="font-bold text-foreground">Privacidad Total</Text>
                <Text className="text-sm text-muted-foreground">
                  Tus datos están protegidos con cifrado de extremo a extremo
                </Text>
              </View>
            </CardContent>
          </Card>

          {/* Feature 2 */}
          <Card className="shadow-soft glass border-0 hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6 text-center space-y-4">
              <View className="w-12 h-12 bg-primary/10 rounded-full items-center justify-center mx-auto">
                <Smartphone size={24} className="text-primary" color="hsl(var(--primary))" />
              </View>
              <View className="space-y-2">
                <Text className="font-bold text-foreground">Multiplataforma</Text>
                <Text className="text-sm text-muted-foreground">
                  Accede desde web, móvil o tablet con sincronización automática
                </Text>
              </View>
            </CardContent>
          </Card>

          {/* Feature 3 */}
          <Card className="shadow-soft glass border-0 hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6 text-center space-y-4">
              <View className="w-12 h-12 bg-primary/10 rounded-full items-center justify-center mx-auto">
                <Zap size={24} className="text-primary" color="hsl(var(--primary))" />
              </View>
              <View className="space-y-2">
                <Text className="font-bold text-foreground">Súper Rápido</Text>
                <Text className="text-sm text-muted-foreground">
                  Interfaz optimizada para una experiencia fluida y responsiva
                </Text>
              </View>
            </CardContent>
          </Card>

          {/* Feature 4 */}
          <Card className="shadow-soft glass border-0 hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6 text-center space-y-4">
              <View className="w-12 h-12 bg-primary/10 rounded-full items-center justify-center mx-auto">
                <Palette size={24} className="text-primary" color="hsl(var(--primary))" />
              </View>
              <View className="space-y-2">
                <Text className="font-bold text-foreground">Diseño Moderno</Text>
                <Text className="text-sm text-muted-foreground">
                  Interfaz elegante que se adapta a tus preferencias visuales
                </Text>
              </View>
            </CardContent>
          </Card>
        </View>

        {/* Footer */}
        <View className="text-center space-y-4 pt-8 border-t border-border/30 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <View className="flex-row items-center justify-center">
            <Text className="text-xs text-muted-foreground">Construido con</Text>
            <Heart size={12} color="hsl(var(--destructive))" className="mx-1" />
            <Text className="text-xs text-muted-foreground">usando React Native, TypeScript y Clean Architecture</Text>
          </View>
          <View className="flex-row justify-center space-x-6">
            <TouchableOpacity>
              <Text className="text-xs text-primary font-medium">Términos</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="text-xs text-primary font-medium">Privacidad</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="text-xs text-primary font-medium">Soporte</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ResponsiveLayout>
  );
}
