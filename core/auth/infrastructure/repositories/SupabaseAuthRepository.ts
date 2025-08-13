import { AuthRepository } from '../../domain/repositories/AuthRepository';
import { User } from '../../domain/entities/User';
import { Profile } from '../../domain/entities/Profile';
import { ProfileMapper } from '../mappers/ProfileMapper';
import { supabaseClient } from '../../../shared/infrastructure/http/SupabaseClient';

export class SupabaseAuthRepository implements AuthRepository {
  async signIn(email: string, password: string): Promise<{ user: User; profile: Profile }> {
    console.log('🔐 Attempting sign in for:', email);
    
    // Validaciones básicas
    if (!email?.trim()) {
      throw new Error('El email es requerido');
    }
    
    if (!password) {
      throw new Error('La contraseña es requerida');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      throw new Error('Por favor ingresa un email válido');
    }
    
    if (password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }
    
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error) {
      console.error('❌ Sign in error:', error.message);
      
      // Mensajes de error más específicos para login
      if (error.status === 400) {
        if (error.message.includes('Invalid login credentials')) {
          throw new Error('Email o contraseña incorrectos');
        } else if (error.message.includes('Email not confirmed')) {
          throw new Error('Por favor confirma tu email antes de iniciar sesión');
        } else if (error.message.includes('Too many requests')) {
          throw new Error('Demasiados intentos. Espera unos minutos e intenta de nuevo');
        } else {
          throw new Error(`Error de inicio de sesión: ${error.message}`);
        }
      } else {
        throw new Error('Error de conexión. Verifica tu internet e intenta de nuevo');
      }
    }
    
    if (!data.user) throw new Error('No se recibieron datos del usuario');

    console.log('✅ Sign in successful for user:', data.user.id);

    const user = User.create({
      id: data.user.id,
      email: data.user.email!,
      emailConfirmed: data.user.email_confirmed_at !== null,
      createdAt: new Date(data.user.created_at),
      lastSignInAt: data.user.last_sign_in_at ? new Date(data.user.last_sign_in_at) : undefined,
    });

    let profile = await this.getProfile(data.user.id);
    if (!profile) {
      console.log('🔄 Profile not found, creating default profile...');
      profile = await this.createDefaultProfile(data.user.id, data.user.email!, data.user.user_metadata?.full_name);
    }

    return { user, profile };
  }

  async signUp(email: string, password: string, fullName: string): Promise<void> {
    console.log('📝 Attempting sign up for:', email);
    
    // Validaciones básicas
    if (!email?.trim()) {
      throw new Error('El email es requerido');
    }
    
    if (!password) {
      throw new Error('La contraseña es requerida');
    }
    
    if (!fullName?.trim()) {
      throw new Error('El nombre completo es requerido');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      throw new Error('Por favor ingresa un email válido');
    }
    
    if (password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }
    
    if (fullName.trim().length < 2) {
      throw new Error('El nombre debe tener al menos 2 caracteres');
    }
    
    // Validación más robusta de contraseña
    if (!/(?=.*[a-zA-Z])/.test(password)) {
      throw new Error('La contraseña debe contener al menos una letra');
    }
    
    console.log('📝 Sign up parameters:', {
      email: email.trim().toLowerCase(),
      passwordLength: password.length,
      fullName: fullName.trim(),
      emailValid: emailRegex.test(email.trim()),
      passwordValid: password.length >= 6,
    });

    // Verificar conectividad de Supabase antes del registro
    try {
      console.log('🔍 Testing Supabase connection...');
      const { data: healthCheck, error: testError } = await supabaseClient
        .from('profiles')
        .select('count')
        .limit(1);
      
      console.log('🔍 Supabase connection test result:', { 
        healthCheck, 
        testError: testError ? {
          message: testError.message,
          code: testError.code,
          details: testError.details,
        } : null 
      });
      
      if (testError && testError.code === '42P01') {
        console.error('❌ La tabla "profiles" no existe en Supabase. Por favor ejecuta el script database-setup.sql');
        throw new Error('La base de datos no está configurada correctamente. Contacta al administrador.');
      }
    } catch (testConnError) {
      console.warn('⚠️ No se pudo verificar la tabla profiles:', testConnError);
    }

    // Verificar configuración de auth
    try {
      console.log('🔍 Testing auth configuration...');
      const { data: sessionData } = await supabaseClient.auth.getSession();
      console.log('🔍 Current session state:', sessionData ? 'exists' : 'none');
    } catch (authTestError) {
      console.warn('⚠️ Auth test failed:', authTestError);
    }
    
    const { data, error } = await supabaseClient.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });

    console.log('📥 Supabase signUp response:', { 
      data: data ? {
        user: data.user ? {
          id: data.user.id,
          email: data.user.email,
          emailConfirmed: data.user.email_confirmed_at !== null,
        } : null,
        session: data.session ? 'exists' : null,
      } : null,
      error: error ? {
        message: error.message,
        status: error.status,
        code: error.code,
        details: error,
      } : null,
    });

    if (error) {
      console.error('❌ Sign up error details:', {
        message: error.message,
        status: error.status,
        code: error.code,
        name: error.name,
      });
      
      // Mensajes de error más específicos y amigables
      if (error.status === 400) {
        if (error.code === 'email_address_invalid') {
          throw new Error('El email ingresado no es válido o está restringido');
        } else if (error.message.includes('Invalid email')) {
          throw new Error('El formato del email no es válido');
        } else if (error.message.includes('Password')) {
          throw new Error('La contraseña debe tener al menos 6 caracteres');
        } else if (error.message.includes('weak_password')) {
          throw new Error('La contraseña es muy débil. Usa al menos 6 caracteres con letras y números');
        } else {
          throw new Error(`Error de registro: ${error.message}`);
        }
      } else if (error.status === 422) {
        if (error.message.includes('User already registered') || error.code === 'user_already_exists') {
          throw new Error('Este email ya está registrado. ¿Quieres iniciar sesión en su lugar?');
        } else {
          throw new Error(`Error de registro: ${error.message}`);
        }
      } else if (error.status === 429) {
        throw new Error('Demasiados intentos de registro. Espera unos minutos e intenta de nuevo');
      } else {
        throw new Error(`Error de conexión: ${error.message}`);
      }
    }

    console.log('✅ Sign up successful for user:', data.user?.id);

    // Si el usuario se creó inmediatamente (sin confirmación de email requerida)
    if (data.user) {
      try {
        await this.createDefaultProfile(data.user.id, email.trim().toLowerCase(), fullName.trim());
        console.log('✅ Default profile created for user:', data.user.id);
      } catch (profileError) {
        console.warn('⚠️ Could not create default profile:', profileError);
        // No lanzamos error aquí porque el usuario ya se registró exitosamente
      }
    }
  }

  async signOut(): Promise<void> {
    console.log('🚪 SupabaseAuthRepository: Attempting to sign out...');
    
    try {
      // Get current session first to check if we're actually signed in
      console.log('🔍 SupabaseAuthRepository: Checking current session...');
      const { data: { session }, error: sessionError } = await supabaseClient.auth.getSession();
      
      if (sessionError) {
        console.warn('⚠️ SupabaseAuthRepository: Error getting session before sign out:', sessionError.message);
        // Don't throw here, just proceed with sign out
      }
      
      if (!session) {
        console.log('ℹ️ SupabaseAuthRepository: No active session found, but proceeding with sign out...');
      } else {
        console.log('✅ SupabaseAuthRepository: Active session found for user:', session.user?.id);
      }
      
      // Perform the actual sign out
      console.log('🔄 SupabaseAuthRepository: Executing signOut with global scope...');
      const { error } = await supabaseClient.auth.signOut({
        scope: 'global' // This ensures all sessions are cleared
      });
      
      if (error) {
        console.error('❌ SupabaseAuthRepository: Sign out error:', error.message);
        
        // Don't throw for certain "expected" errors
        if (error.message.includes('session_not_found') || 
            error.message.includes('refresh_token_not_found') ||
            error.message.includes('User not logged in')) {
          console.log('ℹ️ SupabaseAuthRepository: User was already signed out');
          return; // Success - user is already signed out
        }
        
        throw new Error(`Error al cerrar sesión: ${error.message}`);
      }
      
      console.log('✅ SupabaseAuthRepository: Sign out successful');
    } catch (error: any) {
      console.error('💥 SupabaseAuthRepository: Sign out failed:', error);
      
      // If it's a network error or connection error, we might still want to proceed
      if (error.message?.includes('Failed to fetch') || 
          error.message?.includes('Network request failed') ||
          error.message?.includes('offline')) {
        console.log('ℹ️ SupabaseAuthRepository: Network error during sign out, proceeding locally...');
        return; // Assume success for offline scenarios
      }
      
      throw error;
    }
  }

  async getCurrentUser(): Promise<User | null> {
    const { data: { session } } = await supabaseClient.auth.getSession();
    
    if (!session?.user) return null;

    return User.create({
      id: session.user.id,
      email: session.user.email!,
      emailConfirmed: session.user.email_confirmed_at !== null,
      createdAt: new Date(session.user.created_at),
      lastSignInAt: session.user.last_sign_in_at ? new Date(session.user.last_sign_in_at) : undefined,
    });
  }

  async getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await supabaseClient
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw new Error(error.message);
    }

    return ProfileMapper.toDomain(data);
  }

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile> {
    const updateData = ProfileMapper.toUpdateDatabase(updates);
    
    const { data, error } = await supabaseClient
      .from('profiles')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw new Error(error.message);

    return ProfileMapper.toDomain(data);
  }

  onAuthStateChange(callback: (user: User | null) => void): () => void {
    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          const user = User.create({
            id: session.user.id,
            email: session.user.email!,
            emailConfirmed: session.user.email_confirmed_at !== null,
            createdAt: new Date(session.user.created_at),
            lastSignInAt: session.user.last_sign_in_at ? new Date(session.user.last_sign_in_at) : undefined,
          });
          callback(user);
        } else {
          callback(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }

  private async createDefaultProfile(userId: string, email: string, fullName?: string): Promise<Profile> {
    console.log('🔄 Creating default profile for user:', userId);
    
    // Crear el perfil con datos básicos
    const profileData = {
      id: userId,
      username: email.split('@')[0],
      full_name: fullName || email.split('@')[0],
      email: email,
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Intentar crear la tabla profiles si no existe
    try {
      const { data, error } = await supabaseClient
        .from('profiles')
        .insert(profileData)
        .select()
        .single();

      if (error) {
        console.error('❌ Error creating profile:', error.message);
        
        // Si la tabla no existe, intentar crearla
        if (error.code === '42P01') { // relation does not exist
          await this.createProfilesTable();
          // Intentar insertar nuevamente después de crear la tabla
          const { data: retryData, error: retryError } = await supabaseClient
            .from('profiles')
            .insert(profileData)
            .select()
            .single();

          if (retryError) throw new Error(retryError.message);
          return ProfileMapper.toDomain(retryData);
        }
        
        throw new Error(error.message);
      }

      return ProfileMapper.toDomain(data);
    } catch (error) {
      console.error('❌ Failed to create default profile:', error);
      
      // Si todo falla, crear un perfil mínimo en memoria
      return Profile.create({
        id: userId,
        email: email,
        username: email.split('@')[0],
        fullName: fullName || email.split('@')[0],
        avatarUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  }

  private async createProfilesTable(): Promise<void> {
    console.log('🔧 Attempting to create profiles table...');
    
    // Nota: Esto generalmente se haría con migraciones de SQL, pero como es un demo
    // intentaremos crear la tabla básica. En producción esto debería ser manejado
    // por el administrador de la base de datos.
    const { error } = await supabaseClient.rpc('create_profiles_table');
    
    if (error) {
      console.warn('⚠️ Could not create profiles table automatically:', error.message);
      console.log('📝 Please create the profiles table manually in Supabase with this SQL:');
      console.log(`
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
      `);
    }
  }
}