# Rex Mobile

App móvil de gestión de extintores para técnicos de campo.

## Stack Tecnológico

- **Expo SDK 54** - Framework React Native
- **TypeScript** - Type safety
- **Expo Router 6** - Navegación file-based
- **React Native Paper 5.14** - Material Design 3 UI
- **expo-sqlite 16** - Base de datos local
- **TanStack Query** - Gestión de estado y caché

## Estructura del Proyecto

```
rex-mobile/
├── app/              # Expo Router screens (navegación)
├── components/       # Componentes reutilizables
├── services/         # Lógica de negocio y servicios
├── hooks/            # Custom React hooks
├── types/            # Definiciones TypeScript
├── constants/        # Constantes de la app
├── utils/            # Funciones utilitarias
└── theme/            # Configuración de tema
```

## Comandos de Desarrollo

```bash
# Iniciar servidor de desarrollo
npm start

# Iniciar en Android
npm run android

# Iniciar con caché limpio
npm start -- --clear

# TypeScript check
npm run type-check

# Formatear código
npm run format
```

## Documentación

- **[CLAUDE.md](./docs/CLAUDE.md)** - Guía para Claude Code
- **[PLAN_DESARROLLO.md](./docs/PLAN_DESARROLLO.md)** - Plan de desarrollo por fases
- **[PLAN_IMPLEMENTACION.md](./docs/PLAN_IMPLEMENTACION.md)** - Tareas detalladas de implementación
- **[ANALISIS_STACK_TECNOLOGICO.md](./docs/ANALISIS_STACK_TECNOLOGICO.md)** - Análisis de compatibilidad

## Estado del Proyecto

🚧 **En desarrollo** - Fase 0: Setup Inicial

## Licencia

Propietario - Todos los derechos reservados
