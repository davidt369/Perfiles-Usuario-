import React, { useState } from 'react';
import { View, Alert, Platform, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { FormLayout } from '~/components/ui/responsive-layout';
import { useSignUp } from '../../hooks/useSignUpSimple';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle, 
  Loader2,
  UserPlus
} from 'lucide-react-native';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    fullName?: string;
  }>({});
  
  const signUpMutation = useSignUp();

  // Validación en tiempo real
  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) {
      return 'El email es requerido';
    }
    if (!emailRegex.test(value.trim())) {
      return 'Ingresa un email válido (ej: usuario@dominio.com)';
    }
    return '';
  };

  const validatePassword = (value: string) => {
    if (!value) {
      return 'La contraseña es requerida';
    }
    if (value.length < 6) {
      return 'Mínimo 6 caracteres';
    }
    if (!/(?=.*[a-zA-Z])/.test(value)) {
      return 'Debe contener al menos una letra';
    }
    return '';
  };

  const validateFullName = (value: string) => {
    if (!value.trim()) {
      return 'El nombre es requerido';
    }
    if (value.trim().length < 2) {
      return 'Mínimo 2 caracteres';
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

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    const error = validateFullName(value);
    setErrors(prev => ({ ...prev, fullName: error }));
  };

  const handleRegister = async () => {
    // Validar todos los campos antes de enviar
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const fullNameError = validateFullName(fullName);

    setErrors({
      email: emailError,
      password: passwordError,
      fullName: fullNameError,
    });

    if (emailError || passwordError || fullNameError) {
      Alert.alert('Errores de validación', 'Por favor corrige los errores señalados');
      return;
    }

    try {
      await signUpMutation.mutateAsync({ 
        email: email.trim().toLowerCase(), 
        password, 
        fullName: fullName.trim() 
      });
      Alert.alert(
        '¡Registro exitoso!',
        'Tu cuenta ha sido creada correctamente. Ya puedes iniciar sesión.',
        [{ text: 'Ir a Login', onPress: () => router.replace('./login') }]
      );
    } catch (error: any) {
      console.error('Registration error:', error);
      
      // Manejo específico para usuario ya registrado
      if (error.message.includes('ya está registrado')) {
        Alert.alert(
          'Usuario ya existe',
          'Este email ya está registrado. ¿Quieres iniciar sesión en su lugar?',
          [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Ir a Login', onPress: () => router.push('./login') }
          ]
        );
      } else {
        Alert.alert('Error de registro', error.message);
      }
    }
  };

  const isFormValid = !errors.email && !errors.password && !errors.fullName && 
                     email.trim() && password && fullName.trim();

  return (
    <FormLayout
      title="Crear Cuenta"
      subtitle="Únete a nuestra comunidad y gestiona tu perfil personal"
    >
      <Card className="w-full shadow-soft glass border-0">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-foreground">
            Información Personal
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Completa tus datos para comenzar
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6 px-6 pb-8">
          {/* Campo Nombre Completo */}
          <View className="space-y-3">
            <Text className="text-sm font-semibold text-foreground flex-row items-center">
              Nombre completo <Text className="text-destructive ml-1">*</Text>
            </Text>
            <Input
              placeholder="Tu nombre completo"
              value={fullName}
              onChangeText={handleFullNameChange}
              className={`text-base ${errors.fullName ? 'border-destructive shadow-destructive/10' : 'border-border'} transition-all duration-200`}
              style={{ height: 56 }}
              autoCapitalize="words"
              leftIcon={<User size={16} color="hsl(var(--primary))" />}
              rightIcon={!errors.fullName && fullName ? <CheckCircle size={18} color="hsl(var(--success))" /> : null}
            />
            {errors.fullName ? (
              <Text className="text-xs text-destructive flex-row items-center">
                <AlertCircle size={12} className="text-destructive mr-1" color="hsl(var(--destructive))" />
                {errors.fullName}
              </Text>
            ) : null}
          </View>

          {/* Campo Email */}
          <View className="space-y-3">
            <Text className="text-sm font-semibold text-foreground flex-row items-center">
              Email <Text className="text-destructive ml-1">*</Text>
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
            <Text className="text-sm font-semibold text-foreground flex-row items-center">
              Contraseña <Text className="text-destructive ml-1">*</Text>
            </Text>
            <Input
              placeholder="••••••••"
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry={!showPassword}
              autoComplete="new-password"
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
            ) : !errors.password && password ? (
              <Text className="text-xs text-success flex-row items-center">
                <CheckCircle size={12} className="text-success mr-1" color="hsl(var(--success))" />
                Contraseña válida
              </Text>
            ) : (
              <Text className="text-xs text-muted-foreground">
                Mínimo 6 caracteres con al menos una letra
              </Text>
            )}
          </View>

          {/* Botón de Registro */}
          <View className="pt-4">
            <Button
              onPress={handleRegister}
              disabled={signUpMutation.isPending || !isFormValid}
              className={`w-full gradient-primary shadow-glow ${!isFormValid ? 'opacity-50' : ''} ${signUpMutation.isPending ? 'opacity-70' : ''}`}
              style={{ height: 56 }}
              leftIcon={signUpMutation.isPending ? (
                <Loader2 size={18} color="hsl(var(--primary-foreground))" className="animate-spin" />
              ) : (
                <UserPlus size={18} color="hsl(var(--primary-foreground))" />
              )}
            >
              <Text className="text-base font-bold text-primary-foreground">
                {signUpMutation.isPending ? 'Creando cuenta...' : 'Crear Mi Cuenta'}
              </Text>
            </Button>
          </View>

          {/* Indicador de progreso visual */}
          <View className="flex-row justify-center space-x-2 pt-2">
            <View className={`rounded-full ${fullName ? 'bg-success' : 'bg-muted'}`} style={{ width: 8, height: 8 }} />
            <View className={`rounded-full ${email && !errors.email ? 'bg-success' : 'bg-muted'}`} style={{ width: 8, height: 8 }} />
            <View className={`rounded-full ${password && !errors.password ? 'bg-success' : 'bg-muted'}`} style={{ width: 8, height: 8 }} />
          </View>

          {/* Link a Login */}
          <View className="flex-row justify-center items-center pt-6 border-t border-border/50">
            <Text className="text-muted-foreground">¿Ya tienes cuenta? </Text>
            <Link href="./login" asChild>
              <TouchableOpacity>
                <Text className="text-primary font-bold">Inicia sesión</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </CardContent>
      </Card>
    </FormLayout>
  );
}
