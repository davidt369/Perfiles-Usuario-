import React, { useState, useCallback } from 'react';
import { View, ScrollView, Platform, Alert } from 'react-native';
import { router } from 'expo-router';
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Button } from '~/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Text } from '~/components/ui/text';
import { useAuthStore } from '../../stores/useAuthStore';
import { useSignOutDirectTest } from '../../hooks/useSignOutDirectTest';
import { useSignOut } from '../../hooks/useSignOutSimple';
import { appStyles } from '~/lib/styles';
import { 
  Edit3, 
  LogOut, 
  Shield, 
  ShieldAlert, 
  Mail, 
  User, 
  Calendar, 
  Clock,
  Settings,
  Loader2
} from 'lucide-react-native';

export default function ProfileScreen() {
  const { profile, user } = useAuthStore();
  const signOutDirectTest = useSignOutDirectTest();
  const signOutMutation = useSignOut();
  const [isShowingDialog, setIsShowingDialog] = useState(false);

  const handleSignOutDirect = async () => {
    console.log('🔄 ProfileScreen: Direct sign out (no confirmation)');
    
    try {
      console.log('🔄 ProfileScreen: Calling signOutMutation.mutateAsync()');
      await signOutMutation.mutateAsync();
      
      console.log('✅ ProfileScreen: Sign out completed, navigating to home');
      // Forzar la navegación a la pantalla de inicio después del cierre de sesión
      setTimeout(() => {
        router.replace('/');
      }, 100);
      
    } catch (error: any) {
      console.error('❌ ProfileScreen: Error signing out:', error);
      Alert.alert(
        'Error al cerrar sesión', 
        error.message || 'No se pudo cerrar la sesión. Intenta de nuevo.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleSignOut = () => {
    console.log('🔄 ProfileScreen: handleSignOut called');
    console.log('🔄 ProfileScreen: Showing sign out confirmation dialog');
    
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Cerrar Sesión', 
          style: 'destructive',
          onPress: () => {
            console.log('🔄 ProfileScreen: Confirmation dialog "Cerrar Sesión" button pressed');
            // Usar el hook de prueba que ya sabemos que funciona
            signOutDirectTest.mutateAsync().catch(error => {
              console.error('❌ ProfileScreen: Error signing out:', error);
              Alert.alert(
                'Error al cerrar sesión', 
                error.message || 'No se pudo cerrar la sesión. Intenta de nuevo.',
                [{ text: 'OK' }]
              );
            });
          }
        }
      ]
    );
  };

  if (!profile) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <Text className="text-lg text-muted-foreground">Cargando perfil...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingHorizontal: Platform.OS === 'web' ? 24 : 16,
        paddingVertical: 24,
        ...(Platform.OS === 'web' && { minHeight: '100vh' as any }),
      }}
      showsVerticalScrollIndicator={false}
    >
      <View className={`w-full ${Platform.OS === 'web' ? 'max-w-2xl' : 'max-w-full'} mx-auto space-y-6`}>
        {/* Header Card */}
        <Card className="w-full animate-fade-in" style={appStyles.shadowLg}>
          <CardHeader className="items-center pb-6">
            <Avatar alt="Profile picture" className="border-4 border-border shadow-glow" style={{ width: 128, height: 128 }}>
              {profile.avatarUrl ? (
                <AvatarImage source={{ uri: profile.avatarUrl }} />
              ) : (
                <AvatarFallback className="bg-primary/10">
                  <Text className="text-3xl font-bold text-primary">
                    {profile.getInitials()}
                  </Text>
                </AvatarFallback>
              )}
            </Avatar>
            <View className="items-center mt-6 space-y-2">
              <CardTitle className="text-3xl font-bold text-center">{profile.fullName}</CardTitle>
              <CardDescription className="text-lg">@{profile.username}</CardDescription>
              {user?.emailConfirmed ? (
                <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                  <Shield size={16} className="text-success" color="hsl(var(--success))" />
                  <Text className="text-sm text-success">Email verificado</Text>
                </View>
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                  <ShieldAlert size={16} className="text-warning" color="hsl(var(--warning))" />
                  <Text className="text-sm text-warning">Email sin verificar</Text>
                </View>
              )}
            </View>
          </CardHeader>
        </Card>

        {/* Profile Details Card */}
        <Card className="w-full animate-fade-in" style={appStyles.shadowLg}>
          <CardHeader>
            <CardTitle className="text-xl">Información del Perfil</CardTitle>
            <CardDescription>Detalles de tu cuenta</CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <View className="grid grid-cols-1 gap-4">
              <View className="space-y-2">
                <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                  <Mail size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                  <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Email</Text>
                </View>
                <Text className="text-base text-foreground ml-6">{profile.email}</Text>
              </View>
              
              <View className="space-y-2">
                <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                  <User size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                  <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Nombre de usuario</Text>
                </View>
                <Text className="text-base text-foreground ml-6">@{profile.username}</Text>
              </View>
              
              <View className="space-y-2">
                <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                  <Settings size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                  <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Nombre completo</Text>
                </View>
                <Text className="text-base text-foreground ml-6">{profile.fullName}</Text>
              </View>
              
              <View className="space-y-2">
                <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                  <Calendar size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                  <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Miembro desde</Text>
                </View>
                <Text className="text-base text-foreground ml-6">
                  {profile.createdAt.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </Text>
              </View>

              {user?.lastSignInAt && (
                <View className="space-y-2">
                  <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                    <Clock size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                    <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Último acceso</Text>
                  </View>
                  <Text className="text-base text-foreground ml-6">
                    {user.lastSignInAt.toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </Text>
                </View>
              )}
            </View>
          </CardContent>
        </Card>

        {/* Actions Card */}
        <Card className="w-full animate-fade-in" style={appStyles.shadowLg}>
          <CardHeader>
            <CardTitle className="text-xl">Acciones</CardTitle>
            <CardDescription>Gestiona tu cuenta</CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <Button
              onPress={() => router.push('/profile/edit')}
              className="w-full h-12 gradient-primary"
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                <Edit3 size={18} className="text-primary-foreground" color="hsl(var(--primary-foreground))" />
                <Text className="text-base font-semibold text-primary-foreground">Editar Perfil</Text>
              </View>
            </Button>
            
            {/* Botón de cerrar sesión con confirmación */}
            {/* <Button
              variant="destructive"
              onPress={handleSignOut}
              disabled={signOutMutation.isPending || signOutDirectTest.isPending}
              className="w-full h-12"
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                {signOutMutation.isPending || signOutDirectTest.isPending ? (
                  <Loader2 size={18} className="text-destructive-foreground animate-spin" color="hsl(var(--destructive-foreground))" />
                ) : (
                  <LogOut size={18} className="text-destructive-foreground" color="hsl(var(--destructive-foreground))" />
                )}
                <Text className="text-base font-semibold text-destructive-foreground">
                  {signOutMutation.isPending || signOutDirectTest.isPending ? 'Cerrando...' : 'Cerrar Sesión'}
                </Text>
              </View>
            </Button> */}
            
            {/* Botón alternativo para pruebas */}
            <Button
              variant="outline"
              onPress={async () => {
                console.log('🧪 ProfileScreen: Test direct sign out button pressed');
                try {
                  await signOutDirectTest.mutateAsync();
                } catch (error) {
                  console.error('❌ Test sign out failed:', error);
                  Alert.alert('Error', 'No se pudo cerrar sesión: ' + error);
                }
              }}
              disabled={signOutDirectTest.isPending}
              className="w-full h-12 mt-4"
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }} className="space-x-2">
                <LogOut size={18} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                <Text className="text-base font-semibold text-foreground">Cerrar Sesión</Text>
              </View>
            </Button>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  );
}
