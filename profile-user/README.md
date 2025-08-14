# Visor de Perfiles de Usuario (Ionic React + Capacitor)

> Proyecto académico para demostrar instalación y uso de los componentes básicos de Ionic, creación de una aplicación tipo **Tabs**, ejecución en entorno web y dispositivo/emulador Android; aplicando **Screaming Architecture** y **Atomic Design**.

---
## 1. Resumen del Proyecto
El Visor de Perfiles muestra una lista (seed en memoria) de figuras históricas de la computación. El usuario puede:
- Ver el listado de perfiles (Tab principal "Perfiles").
- Abrir el detalle de cada perfil.
- Consultar estadísticas básicas (Tab2).
- Revisar una sección de Ayuda (Tab3).
- Ver información general de la app (Tab4 "Acerca").

La estructura interna prioriza la separación por dominio (carpeta `domain/user`) para que la arquitectura "grite" el contexto principal, y la UI se organiza con Atomic Design (atoms → molecules → organisms → pages).

---
## 2. Objetivo de la Actividad y Cumplimiento
| Requisito de la Actividad | Evidencia en el Proyecto | Estado |
|---------------------------|--------------------------|--------|
| Instalación de componentes básicos Ionic y dependencias | Uso de `@ionic/react`, `@capacitor/*`, configuración Vite y Capacitor | ✅ Cumplido |
| Creación de primer programa TAB en Ionic | Tabs implementadas en `App.tsx` (Perfiles, Tab2, Ayuda, Acerca) | ✅ Cumplido |
| Ejecución en emulador / dispositivo | Instrucciones detalladas (sección Ejecución Android) + `npx cap open android` | ✅ Cumplido |
| Contenido mínimo: Instalación | Sección "Instalación" | ✅ Cumplido |
| Contenido mínimo: Ejecución | Secciones "Ejecución Web" y "Ejecución Android" | ✅ Cumplido |
| Contenido mínimo: Programa funcional | Listado + Detalle de perfiles navegable; Tabs adicionales | ✅ Cumplido |
| Entrega: Repositorio Git con README de ejecución | Este README + estructura repositorio | ✅ Cumplido |

> Resultado: TODOS los puntos del enunciado fueron implementados y documentados.

---
## 3. Stack Tecnológico
- **Framework UI:** Ionic React 8
- **Runtime:** React 19 + Vite (dev server/build)
- **Nativo:** Capacitor 7 (Android)
- **Lenguaje:** TypeScript
- **Testing:** Vitest + Testing Library, Cypress (E2E opcional)
- **Arquitectura:** Screaming Architecture + Atomic Design

---
## 4. Scripts Principales (package.json)
| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo Vite (hot reload) |
| `npm run build` | Compila TypeScript y genera build de producción |
| `npm run preview` | Sirve build de producción localmente |
| `npm run test.unit` | Ejecuta pruebas unitarias con Vitest |
| `npm run test.e2e` | Ejecuta Cypress (requiere servidor dev activo) |
| `npm run lint` | Linter ESLint |

---
## 5. Instalación
```powershell
# Clonar repositorio
git clone <URL_DEL_REPOSITORIO>
cd myApp

# Instalar dependencias
npm install
```

> Asegúrate de tener Node.js LTS (>= 18) instalado.

Instalación (opcional) de la CLI de Ionic:
```powershell
npm install -g @ionic/cli
```

---
## 6. Ejecución Web (Entorno de Desarrollo)
```powershell
npm run dev
```
Abrir el URL (generalmente `http://localhost:5173`).

---
## 7. Sincronización con Capacitor
Cada vez que cambian dependencias web o assets:
```powershell
npx cap sync android
```
Esto:
1. Copia `dist/` a la plataforma nativa.
2. Actualiza plugins nativos.

---
## 8. Ejecución en Emulador / Dispositivo Android
Prerequisitos:
- Android Studio instalado.
- SDK + Plataforma Android configurada.
- Dispositivo con depuración USB o emulador.

Pasos:
```powershell
# Generar build web (opcional si ya corre dev)
npm run build

# Sincronizar cambios
npx cap sync android

# Abrir el proyecto nativo
npx cap open android
```
Dentro de Android Studio: seleccionar dispositivo/emulador y presionar "Run" (▶).

Ejecución directa (compilación Gradle):
```powershell
./android/gradlew.bat assembleDebug
```
APK resultante: `android/app/build/outputs/apk/debug/`.


---
## 9. Estructura de Carpetas (Resumen)
```
src/
  domain/
    user/
      entities/        # Entidad User
      repositories/    # Contratos (interfaces)
      usecases/        # Casos de uso (GetAllUsers, GetUserById)
  infrastructure/
    user/              # Repo en memoria (InMemoryUserRepository)
  ui/
    components/
      atoms/           # Avatar, Text
      molecules/       # UserCard
      organisms/       # UserList, UserProfile
    pages/             # ProfilesPage, ProfileDetailPage, AboutPage
  pages/ (legacy tabs iniciales de plantilla Ionic)
App.tsx                # Routing + Tabs
```

---
## 10. Arquitectura
### 10.1 Screaming Architecture
Las primeras carpetas comunican claramente el dominio principal: `domain/user`. La app no depende directamente de frameworks en esta capa.

### 10.2 Casos de Uso
- `GetAllUsers`: recupera todos los usuarios.
- `GetUserById`: obtiene un usuario específico.

### 10.3 Atomic Design
| Nivel | Ejemplos | Responsabilidad |
|-------|----------|-----------------|
| Atoms | Avatar, Text | Elementos UI mínimos reutilizables |
| Molecules | UserCard | Composición simple de atoms |
| Organisms | UserList, UserProfile | Componentes complejos con lógica de datos UI |
| Pages | ProfilesPage, ProfileDetailPage, AboutPage | Pantallas y routing |

---
## 11. Flujo de Navegación
1. Tab "Perfiles" (ruta `/tab1` o `/profiles`).
2. Al pulsar un usuario: `/profiles/:id` (detalle).
3. Tab "Estadísticas" (`/tab2`): datos fijos del seed y arquitectura.
4. Tab "Ayuda" (`/tab3`): FAQ interactivo con acordiones.
5. Tab "Acerca" (`/tab4`): información general y metadatos.

---
## 12. Pruebas
Ejecutar pruebas unitarias:
```powershell
npm run test.unit
```
Salida esperada (ejemplo): 2 test files (App + GetAllUsers) pasando.

E2E (opcional):
```powershell
npm run dev
# Nueva terminal
npm run test.e2e
```
> Puedes ampliar los tests agregando interacción con la lista de perfiles mediante Cypress.

---
## 13. Extensibilidad Sugerida
| Idea | Descripción | Dificultad |
|------|-------------|------------|
| Repositorio HTTP | Reemplazar InMemory con fetch a API REST | Baja |
| Creación/Edición de Usuario | Formulario y validaciones | Media |
| Cache / Estado Global | Integrar React Query o Zustand | Media |
| Theming avanzado | Dark/Light dinámico + tokens | Baja |
| Internacionalización | Librería i18n (react-i18next) | Media |

---
## 14. Buenas Prácticas Aplicadas
- Separación clara de capas (domain vs infrastructure vs ui).
- Componentes presentacionales vs lógicos.
- Tipado TypeScript en entidades y contratos.
- Test unitario del caso de uso principal (mínimo requerido en enfoque académico).
- Uso de *lazy* delays simulando latencia para realismo.

---
## 15. Troubleshooting
| Problema | Posible Causa | Solución |
|----------|---------------|----------|
| Dispositivo no aparece | ADB no detecta / drivers | `adb devices`, reinstalar drivers, activar depuración USB |
| Cambios web no se ven en app nativa | Falta `cap sync` | Ejecutar `npx cap sync android` |
| Error al compilar Android | SDK / Gradle desactualizado | Abrir Android Studio y actualizar componentes |
| Estilos rotos | Falta core CSS Ionic | Verificar importaciones en `App.tsx` |
| Tests fallan por JSX | Versión de React / TS no alineada | Revisar `tsconfig.json` y dependencias |

---
## 16. Validación de Requisitos (Resumen)
Todos los puntos del enunciado (instalación, ejecución, tabs funcionales, README con instrucciones) están cubiertos y demostrables mediante la estructura del repositorio y este documento.

---
## 17. Cómo Evaluar Rápidamente
1. Leer README (este) → Confirmar correspondencia con requisitos.
2. Ejecutar `npm install && npm run dev` → Ver tabs funcionales en web.
3. Abrir Android (`npx cap open android`) → Ejecutar en emulador.
4. Navegar: Perfiles → Detalle → Otras tabs.
5. Correr pruebas: `npm run test.unit`.

---
## 18. Licencia / Uso
Uso educativo. Código libre de reutilizar para fines académicos.

---
## 19. Contacto / Créditos
Proyecto generado como artefacto de demostración académica de conceptos de arquitectura frontend + Ionic.

---
### ¿Dudas o mejoras?
Abre un issue en el repositorio o extiende el código siguiendo las sugerencias de la sección Extensibilidad.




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