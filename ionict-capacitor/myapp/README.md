# 👥 Perfiles Históricos

Una aplicación móvil multiplataforma desarrollada con Ionic React para explorar perfiles de figuras históricas destacadas en ciencia, literatura y otras disciplinas.

## 📱 Capturas de Pantalla

La aplicación cuenta con 3 pantallas principales accesibles mediante pestañas:

- **Perfiles**: Lista de usuarios históricos
- **Estadísticas**: Métricas y datos del proyecto
- **Acerca de**: Información técnica y del desarrollador

## 🚀 Características Principales

### ✨ Funcionalidades
- 📋 **Lista de Perfiles**: Visualización de figuras históricas con información detallada
- 👤 **Detalle de Perfil**: Vista completa de cada personalidad histórica
- 📊 **Estadísticas**: Métricas sobre países, edades y contribuciones
- ℹ️ **Información de la App**: Detalles técnicos y arquitectónicos

### 🎨 Interfaz de Usuario
- **Diseño Responsivo**: Optimizado para diferentes tamaños de pantalla
- **Componentes Nativos**: Utiliza componentes de Ionic para experiencia nativa
- **Navegación Intuitiva**: Sistema de pestañas y navegación por stack
- **Tema Adaptativo**: Soporte para modo oscuro del sistema

## 🏗️ Arquitectura del Proyecto

Este proyecto implementa múltiples patrones de diseño y principios arquitectónicos:

### 📐 Arquitecturas Implementadas

#### 🧅 **Clean Architecture**
```
src/
├── domain/           # Entidades y casos de uso (reglas de negocio)
├── infrastructure/   # Implementaciones concretas
└── ui/              # Interfaz de usuario
```

#### ⚛️ **Atomic Design**
```
src/ui/components/
├── atoms/           # Componentes básicos (Avatar, Text)
├── molecules/       # Combinaciones simples (UserCard)
└── organisms/       # Componentes complejos (UserList, UserProfile)
```

#### 📢 **Screaming Architecture**
La estructura del proyecto "grita" su dominio principal: **User**
- Las carpetas principales reflejan el dominio de negocio
- Fácil identificación del propósito de la aplicación

#### 🎯 **Domain-Driven Design (DDD)**
- **Entities**: Modelos de dominio (`User.ts`)
- **Repositories**: Abstracciones de persistencia (`UserRepository.ts`)
- **Use Cases**: Lógica de aplicación (`GetAllUsers.ts`, `GetUserById.ts`)

### 🔧 Patrones de Diseño

- **Repository Pattern**: Abstracción de la capa de datos
- **Dependency Injection**: Inyección manual de dependencias
- **Use Case Pattern**: Encapsulación de lógica de negocio
- **Observer Pattern**: Gestión de estado con React hooks

## 💻 Tecnologías Utilizadas

### 🛠️ Stack Principal
- **[React](https://reactjs.org/)** v18+ - Librería de interfaz de usuario
- **[Ionic](https://ionicframework.com/)** v8+ - Framework de componentes móviles
- **[TypeScript](https://www.typescriptlang.org/)** - Superset tipado de JavaScript
- **[Capacitor](https://capacitorjs.com/)** - Runtime nativo multiplataforma

### 📦 Dependencias Clave
- **React Router** - Navegación y enrutamiento
- **Ionicons** - Iconografía nativa
- **Vite** - Herramienta de build y desarrollo
- **ESLint** - Linting y calidad de código

### 🧪 Testing y Calidad
- **Cypress** - Testing end-to-end
- **Jest** - Testing unitario
- **TypeScript** - Verificación de tipos en tiempo de compilación

## 📂 Estructura del Proyecto

```
myapp/
├── public/                    # Archivos estáticos
│   ├── favicon.png
│   └── manifest.json
├── src/
│   ├── components/           # Componentes auxiliares
│   ├── domain/              # 🏛️ Capa de Dominio
│   │   └── user/
│   │       ├── entities/     # Entidades de negocio
│   │       ├── repositories/ # Contratos de repositorio
│   │       └── usecases/     # Casos de uso
│   ├── infrastructure/      # 🔧 Capa de Infraestructura
│   │   └── user/
│   │       └── InMemoryUserRepository.ts
│   ├── pages/               # Páginas por defecto de Ionic
│   ├── theme/               # Temas y estilos globales
│   └── ui/                  # 🎨 Capa de Presentación
│       ├── components/      # Componentes UI (Atomic Design)
│       │   ├── atoms/
│       │   ├── molecules/
│       │   └── organisms/
│       └── pages/           # Páginas de la aplicación
├── cypress/                 # Tests E2E
├── capacitor.config.ts      # Configuración de Capacitor
├── ionic.config.json        # Configuración de Ionic
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🚦 Instalación y Ejecución

### Prerrequisitos
- **Node.js** v16+ 
- **npm** o **yarn**
- **Ionic CLI**: `npm install -g @ionic/cli`

### 🛠️ Configuración del Proyecto

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd myapp
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
ionic serve
```

4. **Ejecutar en dispositivo móvil**
```bash
# Android
ionic capacitor add android
ionic capacitor run android

# iOS
ionic capacitor add ios
ionic capacitor run ios
```

### 🧪 Testing

```bash
# Tests unitarios
npm test

# Tests E2E con Cypress
npm run cypress:open
```

### 📦 Build para Producción

```bash
# Build web
ionic build

# Build para móvil
ionic capacitor build android
ionic capacitor build ios
```

## 📊 Datos de la Aplicación

### 👥 Perfiles Incluidos
La aplicación incluye 6 perfiles históricos de figuras destacadas:

- **Isaac Newton** (Reino Unido) - Físico y Matemático
- **Marie Curie** (Polonia) - Física y Química
- **Albert Einstein** (Alemania) - Físico Teórico
- **Charles Darwin** (Reino Unido) - Naturalista
- **Nikola Tesla** (Serbia) - Inventor e Ingeniero
- **Ada Lovelace** (Reino Unido) - Matemática y Programadora

### 📈 Estadísticas
- **6** Perfiles totales
- **4** Países representados
- **72** Años de edad promedio
- **3** Siglos representados (XIX, XX, XXI)
- **23** Contribuciones destacadas

## 🎯 Características Técnicas

### 🔄 Gestión de Estado
- **Local State**: React hooks (`useState`, `useEffect`)
- **Navigation State**: React Router con Ionic Router
- **Data Flow**: Unidireccional siguiendo principios de React

### 🏪 Persistencia de Datos
- **Implementación actual**: In-Memory Repository
- **Extensible**: Fácil migración a API REST, GraphQL o base de datos local

### 📱 Compatibilidad
- **Web**: Cualquier navegador moderno
- **Android**: API 22+ (Android 5.1+)
- **iOS**: iOS 13+
- **Desktop**: Electron (potencial)

## 🚀 Roadmap y Mejoras Futuras

### 🔄 Próximas Características
- [ ] Integración con API externa de datos históricos
- [ ] Sistema de favoritos persistente
- [ ] Búsqueda y filtrado avanzado
- [ ] Compartir perfiles en redes sociales
- [ ] Modo offline con sincronización
- [ ] Notificaciones push sobre nuevos perfiles

### 🛠️ Mejoras Técnicas
- [ ] Implementación de Redux/Zustand para estado global
- [ ] Testing unitario completo (>90% cobertura)
- [ ] Implementación de Service Workers (PWA)
- [ ] Optimización de rendimiento con lazy loading
- [ ] Implementación de CI/CD pipeline

## 🤝 Contribución

### 📋 Guías de Contribución
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

### 📝 Estándares de Código
- **TypeScript**: Tipado estricto requerido
- **ESLint**: Configuración estándar del proyecto
- **Naming**: camelCase para variables, PascalCase para componentes
- **Architecture**: Seguir principios de Clean Architecture

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).

## 👨‍💻 Información del Desarrollador

### 🎓 Propósito Educativo
Esta aplicación fue desarrollada como **proyecto educativo** para demostrar:
- Implementación de arquitectura limpia en React Native
- Mejores prácticas en desarrollo móvil multiplataforma
- Patrones de diseño aplicados a aplicaciones reales
- Uso efectivo del ecosistema Ionic + React

### 📧 Contacto
- **Proyecto**: Aplicación de Perfiles Históricos
- **Versión**: 1.0.0
- **Build**: 2025.08.18
- **Plataforma**: Ionic React + Capacitor

---

**⭐ Si este proyecto te ha sido útil, considera darle una estrella en GitHub!**

*Desarrollado con ❤️ usando Ionic React y TypeScript*