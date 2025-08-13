import React, { useState, useEffect } from 'react';
import { View, ScrollView, Alert, Platform, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '~/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { useAuthStore } from '../../stores/useAuthStore';
import { useUpdateProfile } from '../../hooks/useUpdateProfileSimple';
import { appStyles } from '~/lib/styles';
import { 
  Save, 
  X, 
  Loader2,
  Mail,
  User,
  Settings,
  Info,
  Camera,
  Upload,
  Trash2
} from 'lucide-react-native';

export default function EditProfileScreen() {
  const { profile } = useAuthStore();
  const updateProfileMutation = useUpdateProfile();
  
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    avatarUrl: '',
  });

  const [newAvatarUri, setNewAvatarUri] = useState<string | null>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const [errors, setErrors] = useState<{
    username?: string;
    fullName?: string;
  }>({});

  useEffect(() => {
    if (profile) {
      setFormData({
        username: profile.username,
        fullName: profile.fullName,
        avatarUrl: profile.avatarUrl || '',
      });
    }
  }, [profile]);

  // Validaciones en tiempo real
  const validateUsername = (value: string) => {
    if (!value.trim()) {
      return 'El nombre de usuario es requerido';
    }
    if (value.length < 3) {
      return 'Mínimo 3 caracteres';
    }
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      return 'Solo letras, números y guiones bajos';
    }
    return '';
  };

  const validateFullName = (value: string) => {
    if (!value.trim()) {
      return 'El nombre completo es requerido';
    }
    if (value.trim().length < 2) {
      return 'Mínimo 2 caracteres';
    }
    return '';
  };

  const handleUsernameChange = (value: string) => {
    setFormData({ ...formData, username: value });
    const error = validateUsername(value);
    setErrors(prev => ({ ...prev, username: error }));
  };

  const handleFullNameChange = (value: string) => {
    setFormData({ ...formData, fullName: value });
    const error = validateFullName(value);
    setErrors(prev => ({ ...prev, fullName: error }));
  };

  // Función para solicitar permisos de cámara y galería
  const requestPermissions = async () => {
    if (Platform.OS !== 'web') {
      const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
      const { status: galleryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (cameraStatus !== 'granted' || galleryStatus !== 'granted') {
        Alert.alert(
          'Permisos requeridos',
          'Necesitamos permisos para acceder a tu cámara y galería de fotos.',
          [{ text: 'OK' }]
        );
        return false;
      }
    }
    return true;
  };

  // Función para seleccionar imagen desde la galería
  const pickImageFromGallery = async () => {
    const hasPermissions = await requestPermissions();
    if (!hasPermissions) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
        base64: false,
      });

      if (!result.canceled && result.assets[0]) {
        setNewAvatarUri(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo seleccionar la imagen');
    }
  };

  // Función para tomar foto con la cámara
  const takePhotoWithCamera = async () => {
    const hasPermissions = await requestPermissions();
    if (!hasPermissions) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.8,
        base64: false,
      });

      if (!result.canceled && result.assets[0]) {
        setNewAvatarUri(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo tomar la foto');
    }
  };

  // Función para mostrar opciones de selección de imagen
  const showImagePickerOptions = () => {
    Alert.alert(
      'Cambiar Avatar',
      'Selecciona una opción',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Tomar Foto', onPress: takePhotoWithCamera },
        { text: 'Galería', onPress: pickImageFromGallery },
        ...(formData.avatarUrl || newAvatarUri ? [{ text: 'Eliminar Avatar', onPress: removeAvatar, style: 'destructive' as const }] : [])
      ]
    );
  };

  // Función para eliminar avatar
  const removeAvatar = () => {
    setNewAvatarUri(null);
    setFormData({ ...formData, avatarUrl: '' });
  };

  // Función para subir avatar a un servicio (simulada por ahora)
  const uploadAvatar = async (uri: string): Promise<string> => {
    setIsUploadingAvatar(true);
    try {
      // Aquí simularemos la subida - en una implementación real usarías Supabase Storage
      // o cualquier otro servicio de almacenamiento
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simular delay de subida
      
      // Por ahora retornamos la URI local, pero en una implementación real
      // retornarías la URL del archivo subido
      return uri;
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleSave = async () => {
    // Validar todos los campos antes de enviar
    const usernameError = validateUsername(formData.username);
    const fullNameError = validateFullName(formData.fullName);

    setErrors({
      username: usernameError,
      fullName: fullNameError,
    });

    if (usernameError || fullNameError) {
      Alert.alert('Errores de validación', 'Por favor corrige los errores señalados');
      return;
    }

    // Verificar si hay cambios
    const hasChanges = profile && (
      formData.username !== profile.username ||
      formData.fullName !== profile.fullName ||
      formData.avatarUrl !== (profile.avatarUrl || '') ||
      newAvatarUri !== null
    );

    if (!hasChanges) {
      Alert.alert('Sin cambios', 'No se detectaron cambios en el perfil', [
        { text: 'OK', onPress: () => router.replace('/profile') }
      ]);
      return;
    }

    try {
      let finalAvatarUrl = formData.avatarUrl;
      
      // Si hay una nueva imagen seleccionada, subirla primero
      if (newAvatarUri) {
        finalAvatarUrl = await uploadAvatar(newAvatarUri);
      }

      await updateProfileMutation.mutateAsync({
        username: formData.username.trim(),
        fullName: formData.fullName.trim(),
        avatarUrl: finalAvatarUrl,
      });
      
      // Mostrar alerta de éxito y navegar a la pantalla de perfil
      Alert.alert(
        '¡Éxito!',
        'Tu perfil ha sido actualizado correctamente',
        [{ text: 'OK', onPress: () => router.replace('/profile') }]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Error al actualizar el perfil');
    }
  };

  const handleCancel = () => {
    console.log('🔄 EditProfileScreen: Cancel button pressed');
    
    // Si hay cambios, mostrar confirmación
    const hasChanges = profile && (
      formData.username !== profile.username ||
      formData.fullName !== profile.fullName ||
      formData.avatarUrl !== (profile.avatarUrl || '') ||
      newAvatarUri !== null
    );

    console.log('🔄 EditProfileScreen: Has changes:', hasChanges);

    if (hasChanges) {
      console.log('🔄 EditProfileScreen: Showing confirmation dialog');
      Alert.alert(
        'Cancelar edición',
        '¿Estás seguro? Se perderán los cambios no guardados.',
        [
          { 
            text: 'Continuar editando', 
            style: 'cancel',
            onPress: () => console.log('🔄 EditProfileScreen: User chose to continue editing')
          },
          { 
            text: 'Descartar cambios', 
            style: 'destructive',
            onPress: () => {
              console.log('🔄 EditProfileScreen: User chose to discard changes, navigating to profile');
              router.replace('/profile');
            }
          }
        ]
      );
    } else {
      // Si no hay cambios, volver directamente
      console.log('🔄 EditProfileScreen: No changes detected, navigating to profile directly');
      router.replace('/profile');
    }
  };

  const isFormValid = !errors.username && !errors.fullName && 
                     formData.username.trim() && formData.fullName.trim();
  
  const isProcessing = updateProfileMutation.isPending || isUploadingAvatar;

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
      {/* Overlay de carga mientras se actualiza */}
      {isProcessing && (
        <View className="absolute inset-0 bg-background/80 z-50" style={{ alignItems: 'center', justifyContent: 'center' }}>
          <View className="bg-card p-6 rounded-xl" style={{ ...appStyles.shadowLg, alignItems: 'center' }}>
            <Loader2 size={32} className="text-primary animate-spin" color="hsl(var(--primary))" />
            <Text className="text-foreground mt-4 font-medium">
              {isUploadingAvatar ? 'Subiendo imagen...' : 'Actualizando perfil...'}
            </Text>
          </View>
        </View>
      )}

      <View className={`w-full ${Platform.OS === 'web' ? 'max-w-2xl' : 'max-w-full'} mx-auto space-y-6`}>
        {/* Header Card */}
        <Card className="w-full" style={appStyles.shadowLg}>
          <CardHeader className="items-center pb-6">
            <View className="relative">
              <TouchableOpacity onPress={showImagePickerOptions} disabled={isUploadingAvatar}>
                <Avatar alt="Profile picture" className="border-4 border-border" style={{ width: 128, height: 128 }}>
                  {newAvatarUri ? (
                    <AvatarImage source={{ uri: newAvatarUri }} />
                  ) : formData.avatarUrl ? (
                    <AvatarImage source={{ uri: formData.avatarUrl }} />
                  ) : (
                    <AvatarFallback className="bg-primary/10">
                      <Text className="text-3xl font-bold text-primary">
                        {profile.getInitials()}
                      </Text>
                    </AvatarFallback>
                  )}
                </Avatar>
                
                {/* Overlay de carga para avatar */}
                {isUploadingAvatar && (
                  <View className="absolute inset-0 bg-black/50 rounded-full items-center justify-center">
                    <Loader2 size={24} className="text-white animate-spin" color="white" />
                  </View>
                )}
                
                {/* Icono de cámara */}
                <View className="absolute bottom-0 right-0 bg-primary rounded-full p-2 border-2 border-background">
                  <Camera size={20} className="text-primary-foreground" color="hsl(var(--primary-foreground))" />
                </View>
              </TouchableOpacity>
            </View>
            
            <View className="items-center mt-6 space-y-2">
              <CardTitle className="text-3xl font-bold text-center">{formData.fullName || profile.fullName}</CardTitle>
              <CardDescription className="text-lg">@{formData.username || profile.username}</CardDescription>
              <View className="flex-row items-center space-x-2">
                <Info size={16} className="text-primary" color="hsl(var(--primary))" />
                <Text className="text-sm text-primary">Toca la imagen para cambiar avatar</Text>
              </View>
            </View>
          </CardHeader>
        </Card>

        {/* Form Card */}
        <Card className="w-full" style={appStyles.shadowLg}>
          <CardHeader>
            <CardTitle className="text-xl">Información Personal</CardTitle>
            <CardDescription>Los campos marcados con * son obligatorios</CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Sección de Avatar */}
            <View className="space-y-4">
              <View className="flex-row items-center space-x-2">
                <Camera size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Avatar</Text>
              </View>
              
              <View className="ml-6 space-y-3">
                <View className="flex-row space-x-3">
                  <Button 
                    variant="outline" 
                    onPress={pickImageFromGallery}
                    disabled={isUploadingAvatar}
                    className="flex-1 h-10"
                  >
                    <View className="flex-row items-center space-x-2">
                      <Upload size={16} className="text-foreground" color="hsl(var(--foreground))" />
                      <Text className="text-sm font-medium text-foreground">Galería</Text>
                    </View>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onPress={takePhotoWithCamera}
                    disabled={isUploadingAvatar}
                    className="flex-1 h-10"
                  >
                    <View className="flex-row items-center space-x-2">
                      <Camera size={16} className="text-foreground" color="hsl(var(--foreground))" />
                      <Text className="text-sm font-medium text-foreground">Cámara</Text>
                    </View>
                  </Button>
                  
                  {(formData.avatarUrl || newAvatarUri) && (
                    <Button 
                      variant="outline" 
                      onPress={removeAvatar}
                      disabled={isUploadingAvatar}
                      className="h-10 px-3"
                    >
                      <Trash2 size={16} className="text-destructive" color="hsl(var(--destructive))" />
                    </Button>
                  )}
                </View>
                
                {newAvatarUri && (
                  <View className="bg-accent/20 p-3 rounded-lg">
                    <Text className="text-xs text-accent-foreground">
                      ✓ Nueva imagen seleccionada. Se subirá al guardar los cambios.
                    </Text>
                  </View>
                )}
                
                {isUploadingAvatar && (
                  <View className="bg-primary/10 p-3 rounded-lg">
                    <View className="flex-row items-center space-x-2">
                      <Loader2 size={16} className="text-primary animate-spin" color="hsl(var(--primary))" />
                      <Text className="text-xs text-primary">Subiendo imagen...</Text>
                    </View>
                  </View>
                )}
              </View>
            </View>

            {/* Campo Email (solo lectura) */}
            <View className="space-y-2">
              <View className="flex-row items-center space-x-2">
                <Mail size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Email</Text>
              </View>
              <Input
                value={profile.email}
                editable={false}
                className="bg-muted text-muted-foreground ml-6"
              />
              <Text className="text-xs text-muted-foreground ml-6">
                El email no se puede cambiar
              </Text>
            </View>

            {/* Campo Username */}
            <View className="space-y-2">
              <View className="flex-row items-center space-x-2">
                <User size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Nombre de usuario <Text className="text-destructive">*</Text>
                </Text>
              </View>
              <Input
                placeholder="nombre_usuario"
                value={formData.username}
                onChangeText={handleUsernameChange}
                autoCapitalize="none"
                className={`ml-6 h-12 ${errors.username ? 'border-destructive' : 'border-border'}`}
              />
              {errors.username ? (
                <Text className="text-xs text-destructive mt-1 ml-6">{errors.username}</Text>
              ) : (
                <Text className="text-xs text-muted-foreground ml-6">
                  Solo letras, números y guiones bajos
                </Text>
              )}
            </View>
            
            {/* Campo Full Name */}
            <View className="space-y-2">
              <View className="flex-row items-center space-x-2">
                <Settings size={16} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Nombre completo <Text className="text-destructive">*</Text>
                </Text>
              </View>
              <Input
                placeholder="Tu nombre completo"
                value={formData.fullName}
                onChangeText={handleFullNameChange}
                autoCapitalize="words"
                className={`ml-6 h-12 ${errors.fullName ? 'border-destructive' : 'border-border'}`}
              />
              {errors.fullName ? (
                <Text className="text-xs text-destructive mt-1 ml-6">{errors.fullName}</Text>
              ) : null}
            </View>
          </CardContent>
        </Card>

        {/* Actions Card */}
        <Card className="w-full" style={appStyles.shadowLg}>
          <CardHeader>
            <CardTitle className="text-xl">Acciones</CardTitle>
            <CardDescription>Confirma o cancela los cambios</CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <Button
              onPress={handleSave}
              disabled={isProcessing || !isFormValid}
              className={`w-full h-12 ${!isFormValid ? 'opacity-50' : ''}`}
            >
              <View className="flex-row items-center space-x-2">
                {isProcessing ? (
                  <Loader2 size={18} className="text-primary-foreground animate-spin" color="hsl(var(--primary-foreground))" />
                ) : (
                  <Save size={18} className="text-primary-foreground" color="hsl(var(--primary-foreground))" />
                )}
                <Text className="text-base font-semibold text-primary-foreground">
                  {isUploadingAvatar ? 'Subiendo imagen...' : isProcessing ? 'Guardando...' : 'Guardar Cambios'}
                </Text>
              </View>
            </Button>
            
            <Button
              variant="outline"
              onPress={handleCancel}
              disabled={false} // El botón de cancelar siempre debe estar disponible
              className="w-full h-12"
            >
              <View className="flex-row items-center space-x-2">
                <X size={18} className="text-muted-foreground" color="hsl(var(--muted-foreground))" />
                <Text className="text-base font-semibold text-foreground">Cancelar</Text>
              </View>
            </Button>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  );
}
