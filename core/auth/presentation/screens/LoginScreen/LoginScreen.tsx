import React, { useState } from 'react';
import { View, Alert, Platform, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { FormLayout } from '~/components/ui/responsive-layout';
import { useSignIn } from '../../hooks/useSignInSimple';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Loader2,
  LogIn,
  CheckCircle,
  AlertCircle
} from 'lucide-react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  
  const signInMutation = useSignIn();

  // Validación en tiempo real
  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) {
      return 'El email es requerido';
    }
    if (!emailRegex.test(value.trim())) {
      return 'Ingresa un email válido';
    }
    return '';
  };

  const validatePassword = (value: string) => {
    if (!value) {
      return 'La contraseña es requerida';
    }
    if (value.length < 6) {
      return 'La contraseña debe tener al menos 6 caracteres';
    }
    return '';
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    const error = validateEmail(value);
    setErrors(prev => ({ ...prev, email: error }));
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    const error = validatePassword(value);
    setErrors(prev => ({ ...prev, password: error }));
  };

  const handleLogin = async () => {
    // Validar todos los campos antes de enviar
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setErrors({
      email: emailError,
      password: passwordError,
    });

    if (emailError || passwordError) {
      Alert.alert('Errores de validación', 'Por favor corrige los errores señalados');
      return;
    }

    try {
      await signInMutation.mutateAsync({ 
        email: email.trim().toLowerCase(), 
        password 
      });
      router.replace('../profile/');
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Manejo específico de errores de login
      if (error.message.includes('Email o contraseña incorrectos')) {
        Alert.alert(
          'Credenciales incorrectas',
          'Verifica tu email y contraseña e intenta de nuevo.',
          [
            { text: 'OK' },
            { text: '¿Olvidaste tu contraseña?', onPress: () => {
              Alert.alert('Recuperar contraseña', 'Funcionalidad próximamente disponible');
            }}
          ]
        );
      } else {
        Alert.alert('Error de inicio de sesión', error.message);
      }
    }
  };

  const isFormValid = !errors.email && !errors.password && email.trim() && password;

  return (
    <FormLayout
      title="¡Bienvenido de vuelta!"
      subtitle="Inicia sesión para acceder a tu perfil personal"
    >
      <Card className="w-full shadow-soft glass border-0">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-foreground">
            Iniciar Sesión
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Ingresa tus credenciales para continuar
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6 px-6 pb-8">
          {/* Campo Email */}
          <View className="space-y-3">
            <Text className="text-sm font-semibold text-foreground flex-row items-center">
              Email
            </Text>
            <Input
              placeholder="tu@email.com"
              value={email}
              onChangeText={handleEmailChange}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              className={`text-base ${errors.email ? 'border-destructive shadow-destructive/10' : 'border-border'} transition-all duration-200`}
              style={{ height: 56 }}
              leftIcon={<Mail size={16} color="hsl(var(--primary))" />}
              rightIcon={!errors.email && email ? <CheckCircle size={18} color="hsl(var(--success))" /> : null}
            />
            {errors.email ? (
              <Text className="text-xs text-destructive flex-row items-center">
                <AlertCircle size={12} className="text-destructive mr-1" color="hsl(var(--destructive))" />
                {errors.email}
              </Text>
            ) : null}
          </View>
          
          {/* Campo Contraseña */}
          <View className="space-y-3">
            <View className="flex-row justify-between items-center">
              <Text className="text-sm font-semibold text-foreground flex-row items-center">
                Contraseña
              </Text>
              <TouchableOpacity
                onPress={() => Alert.alert('Recuperar contraseña', 'Funcionalidad próximamente disponible')}
              >
                <Text className="text-xs text-primary font-medium">¿Olvidaste tu contraseña?</Text>
              </TouchableOpacity>
            </View>
            <Input
              placeholder="••••••••"
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry={!showPassword}
              autoComplete="current-password"
              className={`text-base ${errors.password ? 'border-destructive shadow-destructive/10' : 'border-border'} transition-all duration-200`}
              style={{ height: 56 }}
              leftIcon={<Lock size={16} color="hsl(var(--primary))" />}
              rightIcon={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? (
                    <EyeOff size={18} color="hsl(var(--muted-foreground))" />
                  ) : (
                    <Eye size={18} color="hsl(var(--muted-foreground))" />
                  )}
                </TouchableOpacity>
              }
            />
            {errors.password ? (
              <Text className="text-xs text-destructive flex-row items-center">
                <AlertCircle size={12} className="text-destructive mr-1" color="hsl(var(--destructive))" />
                {errors.password}
              </Text>
            ) : null}
          </View>

          {/* Botón de Login */}
          <View className="pt-4">
            <Button
              onPress={handleLogin}
              disabled={signInMutation.isPending || !isFormValid}
              className={`w-full gradient-primary shadow-glow ${!isFormValid ? 'opacity-50' : ''} ${signInMutation.isPending ? 'opacity-70' : ''}`}
              style={{ height: 56 }}
              leftIcon={signInMutation.isPending ? (
                <Loader2 size={18} color="hsl(var(--primary-foreground))" className="animate-spin" />
              ) : (
                <LogIn size={18} color="hsl(var(--primary-foreground))" />
              )}
            >
              <Text className="text-base font-bold text-primary-foreground">
                {signInMutation.isPending ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </Text>
            </Button>
          </View>

          {/* Indicador de progreso visual */}
          <View className="flex-row justify-center space-x-2 pt-2">
            <View className={`rounded-full ${email && !errors.email ? 'bg-success' : 'bg-muted'}`} style={{ width: 8, height: 8 }} />
            <View className={`rounded-full ${password && !errors.password ? 'bg-success' : 'bg-muted'}`} style={{ width: 8, height: 8 }} />
          </View>

          {/* Link a Registro */}
          <View className="flex-row justify-center items-center pt-6 border-t border-border/50">
            <Text className="text-muted-foreground">¿No tienes cuenta? </Text>
            <Link href="./register" asChild>
              <TouchableOpacity>
                <Text className="text-primary font-bold">Regístrate gratis</Text>
              </TouchableOpacity>
            </Link>
          </View>

          {/* Demo credentials hint */}
          <View className="mt-4 p-3 bg-secondary/30 rounded-lg border border-border/50">
            <Text className="text-xs text-muted-foreground text-center flex-row items-center justify-center">
              <Mail size={12} color="hsl(var(--muted-foreground))" className="mr-1" /> Usa cualquier email válido para crear una cuenta de prueba
            </Text>
          </View>
        </CardContent>
      </Card>
    </FormLayout>
  );
}
