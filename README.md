\David\Documents\APKMobile\react-native\native-pro\README.md
# Visor de Perfiles de Usuario - React Native

Una aplicación completa de gestión de perfiles de usuario construida con React Native, **Clean Architecture**, **TanStack Query**, **Zustand** y Supabase.

## 🏗️ Arquitectura

Este proyecto implementa **Clean Architecture** y **Screaming Architecture** con las siguientes capas:

### Core (Dominio y Lógica de Negocio)
```
core/
├── auth/                          # Módulo de Autenticación
│   ├── domain/                    # Capa de Dominio
│   │   ├── entities/              # Entidades de negocio
│   │   │   ├── User.ts           # Usuario
│   │   │   └── Profile.ts        # Perfil
│   │   ├── repositories/          # Interfaces de repositorios
│   │   │   └── AuthRepository.ts
│   │   └── use-cases/            # Casos de uso
│   │       ├── SignInUseCase.ts
│   │       ├── SignUpUseCase.ts
│   │       ├── SignOutUseCase.ts
│   │       └── UpdateProfileUseCase.ts
│   ├── infrastructure/           # Capa de Infraestructura
│   │   ├── repositories/
│   │   │   └── SupabaseAuthRepository.ts
│   │   └── mappers/
│   │       └── ProfileMapper.ts
│   └── presentation/            # Capa de Presentación
│       ├── stores/              # Zustand stores
│       │   └── useAuthStore.ts
│       ├── hooks/               # TanStack Query hooks
│       │   ├── useSignIn.ts
│       │   ├── useSignUp.ts
│       │   ├── useSignOut.ts
│       │   ├── useUpdateProfile.ts
│       │   └── useAuthInitialization.ts
│       ├── providers/
│       │   └── AuthProvider.tsx
│       └── screens/             # Componentes de pantalla
└── shared/                      # Recursos compartidos
    ├── infrastructure/
    │   └── http/
    │       └── SupabaseClient.ts
    └── presentation/
        └── providers/
            └── QueryProvider.tsx
```

## 🚀 Características

- 🧱 **Clean Architecture**: Separación clara de responsabilidades
- � **Screaming Architecture**: Estructura que comunica su propósito
- �🔐 **Autenticación completa** con Supabase
- 👤 **Gestión de perfiles** con datos persistentes
- 🎨 **UI moderna** con NativeWind y componentes reutilizables
- 📱 **Multiplataforma** (iOS, Android, Web)
- 🌓 **Modo claro/oscuro**
- 🚀 **Navegación fluida** con Expo Router
- ⚡ **Estado reactivo** con Zustand
- 🔄 **Cache inteligente** con TanStack Query

## 🛠️ Tecnologías

### Core
- **React Native** con Expo
- **TypeScript** para tipado estático
- **Expo Router** para navegación

### Estado y Datos
- **TanStack Query** para manejo de estado del servidor
- **Zustand** para estado global de la aplicación
- **Supabase** para backend y autenticación

### UI/UX
- **NativeWind** para estilos (Tailwind CSS)
- **React Native Reanimated** para animaciones
- **@rn-primitives** para componentes base

## Estructura del Proyecto

```
app/
├── _layout.tsx           # Layout principal con AuthProvider
├── index.tsx             # Pantalla de bienvenida
├── auth/
│   ├── login.tsx         # Pantalla de inicio de sesión
│   └── register.tsx      # Pantalla de registro
└── profile/
    ├── index.tsx         # Pantalla de perfil de usuario
    └── edit.tsx          # Pantalla de edición de perfil

lib/
├── auth/
│   └── AuthContext.tsx   # Contexto de autenticación
├── supabase/
│   └── supabase.ts      # Cliente de Supabase
├── types.ts             # Tipos TypeScript
└── utils.ts             # Utilidades

components/
└── ui/                  # Componentes de interfaz reutilizables
```

## Instalación y Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com)
2. En el SQL Editor, ejecuta el script de la base de datos:

```sql
-- Crear tabla de perfiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  username TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Políticas de seguridad
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Función para crear perfil automáticamente
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, username, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    SPLIT_PART(NEW.email, '@', 1),
    NEW.raw_user_meta_data->>'full_name'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

3. Actualiza las variables en `app.json` con tus credenciales de Supabase

### 3. Ejecutar la aplicación

```bash
# Desarrollo general
npm run dev

# Específico por plataforma
npm run dev:web      # Web
npm run dev:android  # Android
npm run dev:ios      # iOS
```

## Funcionalidades Implementadas

### ✅ Autenticación
- Registro de usuarios con email y contraseña
- Inicio de sesión
- Cierre de sesión
- Gestión automática de sesiones

### ✅ Perfiles de Usuario
- Visualización de perfil con imagen placeholder
- Edición de información personal
- Actualización en tiempo real sin recargas
- Persistencia de datos en Supabase

### ✅ Navegación
- Navegación fluida entre pantallas
- Protección de rutas (solo usuarios autenticados)
- Estados de carga y error

### ✅ UI/UX
- Diseño responsive
- Modo claro/oscuro
- Componentes reutilizables
- Animaciones suaves

## Estructura de la Base de Datos

### Tabla `profiles`
```sql
- id: UUID (PK, FK a auth.users)
- email: TEXT
- username: TEXT
- full_name: TEXT
- avatar_url: TEXT (opcional)
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

## Tecnologías Utilizadas

- **React Native** con Expo
- **TypeScript** para tipado estático
- **Expo Router** para navegación
- **Supabase** para backend y autenticación
- **NativeWind** para estilos (Tailwind CSS)
- **React Native Reanimated** para animaciones

## Scripts Disponibles

```bash
npm run dev           # Inicio en modo desarrollo
npm run dev:web       # Desarrollo web
npm run dev:android   # Desarrollo Android
npm run dev:ios       # Desarrollo iOS
npm run clean         # Limpiar caché y node_modules
```

## Próximas Mejoras

- [ ] Subida de imágenes de perfil
- [ ] Validación de formularios más robusta
- [ ] Recuperación de contraseña
- [ ] Configuraciones de privacidad
- [ ] Notificaciones push

## Contribución

1. Fork el proyecto
2. Crea una rama para tu característica (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -am 'Añadir nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la licencia MIT.