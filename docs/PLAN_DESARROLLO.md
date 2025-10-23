# Plan de Desarrollo - App de Gestión de Extintores

## 📋 Análisis del Proyecto

### Stack Tecnológico ✅

Tu elección de tecnologías es excelente y compatible:

- **React Native + Expo**: Perfecto para desarrollo rápido y multiplataforma
- **Expo Router**: Navegación moderna y basada en archivos
- **React Native Paper**: UI components con Material Design
- **expo-sqlite**: Base de datos local robusta
- **TypeScript**: Tipo seguro y mantenible

### Consideraciones Importantes

- **UX prioritario**: Diseño para uso en campo (botones grandes, accesibles con una mano)
- **Offline-first**: Todo debe funcionar sin internet
- **Parametrizable**: Campos configurables desde API
- **Rendimiento**: Lista optimizada (virtualizada) para muchos registros

---

## 🎯 Estrategia de Desarrollo: "Visual First, Feature by Feature"

**Filosofía**: Cada fase entrega valor testeable y demostrable

---

## 📅 FASE 1: Fundación Visual y Navegación

**Duración estimada**: 1-1.5 semanas

### Objetivos

- Estructura de carpetas y configuración inicial
- Sistema de navegación completo
- Tema visual (claro/oscuro) funcional
- Pantallas "vacías" pero navegables

### Entregables

#### 1. Configuración del proyecto

- Setup de Expo + TypeScript
- Instalación de dependencias
- Configuración de Expo Router
- Estructura de carpetas (`/app`, `/components`, `/services`, `/types`)

#### 2. Sistema de navegación

- Drawer navigation (menú lateral)
- Stack navigation para detalles
- Estructura de rutas (`/app/index.tsx`, `/app/recibo/[id].tsx`)

#### 3. Theming completo

- Provider de React Native Paper
- Theme customizado (colores corporativos)
- Switch claro/oscuro/automático funcional
- Persistencia de preferencia de tema

#### 4. Pantallas base (sin datos reales)

- Bandeja principal (lista vacía con mensaje)
- Detalle de recibo (layout vacío)
- Nuevo registro (formulario vacío)
- Configuración
- Sobre la app

### Testeable

- ✓ Navegación fluida entre todas las pantallas
- ✓ Drawer abre/cierra correctamente
- ✓ Cambio de tema funciona y persiste
- ✓ Puede mostrarse a stakeholders

---

## 📅 FASE 2: Datos Mock y UI Completa

**Duración estimada**: 1.5-2 semanas

### Objetivos

- Diseño visual definitivo de todos los componentes
- Sistema de datos mock (JSON estático)
- Interacciones básicas sin persistencia

### Entregables

#### 1. Componentes UI principales

- Card de recibo para lista (con estados visuales)
- Formulario parametrizable (componente reutilizable)
- Botones de acción (editar, anular, imprimir)
- Filtros y búsqueda (UI)
- Loading states y empty states

#### 2. Bandeja principal funcional

- Lista con datos mock (20-30 registros)
- Filtros por estado, fecha, cliente
- Búsqueda en tiempo real
- Pull-to-refresh (visual)
- Indicadores de estado (sincronizado, pendiente, anulado)

#### 3. Vista detalle completa

- Layout de cabecera con datos cliente
- Sección de extintores en préstamo
- Lista detallada de extintores trabajados
- Menú de acciones (botones grandes, táctiles)

#### 4. Formulario nuevo registro

- Campos parametrizables (renderizado dinámico)
- Sección cabecera (cliente, teléfono, ubicación)
- Sección extintores (múltiples items)
- Botón agregar/quitar extintor
- Validaciones visuales

### Testeable

- ✓ Navegación completa con datos realistas
- ✓ Todas las pantallas visualmente terminadas
- ✓ Interacciones responden (aunque no persistan)
- ✓ UX evaluable por usuarios finales
- ✓ **HITO DEMOSTRABLE**: App luce profesional y completa

---

## 📅 FASE 3: Base de Datos Local (SQLite)

**Duración estimada**: 1-1.5 semanas

### Objetivos

- Implementar persistencia local completa
- CRUD funcional offline
- Migración de datos mock a BD real

### Entregables

#### 1. Diseño de base de datos

- Esquema normalizado (tablas: `recibos`, `extintores`, `clientes`)
- Migraciones iniciales
- Índices para búsquedas rápidas

#### 2. Capa de acceso a datos (Repository Pattern)

- Servicio de base de datos (`DatabaseService`)
- Operaciones CRUD para cada entidad
- Queries optimizadas para listados

#### 3. Integración con UI existente

- Reemplazar datos mock con queries reales
- Guardar nuevos registros en BD
- Actualizar registros existentes
- Marcar registros como anulados (soft delete)

#### 4. Sistema de estado de sincronización

- Campo `synced` en registros
- Lógica para marcar pendientes de sync

### Testeable

- ✓ Crear registros que persisten al cerrar app
- ✓ Editar y ver cambios reflejados
- ✓ Anular registros (mantienen historial)
- ✓ Búsqueda funciona con datos reales
- ✓ **HITO**: App funciona 100% offline

---

## 📅 FASE 4: Escaneo QR y Cámara

**Duración estimada**: 1 semana

### Objetivos

- Escaneo de códigos QR/barras
- Pre-llenado de formularios
- UX optimizada para trabajo en campo

### Entregables

#### 1. Módulo de cámara

- Permisos de cámara
- Pantalla de escaneo (UI limpia, con guías)
- Detección de códigos QR y barras

#### 2. Integración con formulario

- Parseo de datos del QR
- Pre-llenado automático de campos
- Opción de escaneo múltiple (varios extintores)
- Feedback visual (vibración, sonido)

#### 3. Manejo de errores

- QR no válido
- Permisos denegados
- Fallback a entrada manual

### Testeable

- ✓ Escanear QR precarga datos correctamente
- ✓ Puede continuar con entrada manual
- ✓ Agregar múltiples extintores por escaneo

---

## 📅 FASE 5: Sincronización con Backend

**Duración estimada**: 1.5-2 semanas

### Objetivos

- Conexión con API REST
- Sincronización bidireccional
- Manejo de conflictos

### Entregables

#### 1. Servicio de API

- Cliente HTTP (axios/fetch)
- Endpoints parametrizables
- Autenticación (si aplica)
- Manejo de errores de red

#### 2. Sistema de sincronización

- Detección de conexión (expo-netinfo)
- Queue de registros pendientes
- Sincronización automática en background
- Reintentos con backoff exponencial

#### 3. Gestión de configuración parametrizable

- Fetch de campos configurables desde API
- Cacheo de configuración
- Update de esquema de formularios

#### 4. Indicadores de estado

- Badge de registros pendientes
- Animaciones de sincronización
- Notificaciones de éxito/error

### Testeable

- ✓ Registros se envían automáticamente con conexión
- ✓ Funciona sin internet, sincroniza al reconectar
- ✓ Configuración se actualiza desde servidor
- ✓ Manejo robusto de errores de red

---

## 📅 FASE 6: Impresión en Campo

**Duración estimada**: 1 semana

### Objetivos

- Generar recibos imprimibles
- Soporte para impresoras Bluetooth
- Templates parametrizables

### Entregables

#### 1. Sistema de templates

- Template HTML de recibo
- Datos dinámicos inyectados
- Logo y formato corporativo

#### 2. Módulo de impresión

- Integración con `expo-print`
- Preview antes de imprimir
- Manejo de impresoras disponibles

#### 3. Opciones de salida

- Imprimir directo
- Guardar como PDF
- Compartir vía WhatsApp/email

### Testeable

- ✓ Generar preview de recibo
- ✓ Imprimir en impresora conectada
- ✓ Exportar PDF

---

## 📅 FASE 7: Optimización y Pulido

**Duración estimada**: 1-1.5 semanas

### Objetivos

- Rendimiento optimizado
- UX refinada
- Mantenimiento de datos

### Entregables

#### 1. Optimizaciones

- Lista virtualizada (FlatList optimizada)
- Lazy loading de imágenes
- Debounce en búsquedas
- Caché inteligente

#### 2. Mantenimiento de datos

- Pantalla de gestión de almacenamiento
- Exportación de registros antiguos
- Limpieza de registros sincronizados
- Alertas de espacio bajo

#### 3. Detalles UX

- Animaciones suaves
- Feedback táctil
- Gestos intuitivos (swipe to delete, etc.)
- Mensajes de error amigables

#### 4. Testing final

- Tests en dispositivos reales
- Pruebas de campo con usuarios
- Ajustes de usabilidad

### Testeable

- ✓ App responde rápido con 1000+ registros
- ✓ UX fluida y profesional
- ✓ Manejo de almacenamiento inteligente

---

## 📅 FASE 8: Deploy y Monitoreo (opcional)

**Duración estimada**: 3-5 días

### Entregables

- Build de producción (APK/AAB)
- Configuración de updates OTA (Expo)
- Analytics básico (opcional)
- Documentación de usuario

---

## ⏱️ Resumen de Tiempos

| Fase | Duración | Acumulado |
|------|----------|-----------|
| 1. Fundación Visual | 1-1.5 sem | 1-1.5 sem |
| 2. UI Completa + Mock | 1.5-2 sem | 2.5-3.5 sem |
| 3. Base de Datos | 1-1.5 sem | 3.5-5 sem |
| 4. Escaneo QR | 1 sem | 4.5-6 sem |
| 5. Sincronización | 1.5-2 sem | 6-8 sem |
| 6. Impresión | 1 sem | 7-9 sem |
| 7. Optimización | 1-1.5 sem | 8-10.5 sem |
| 8. Deploy | 3-5 días | 8.5-11 sem |

**Tiempo total estimado**: 8-11 semanas (2-3 meses)

---

## 🎯 Hitos Clave Demostrables

- **Semana 1-2**: App navegable con tema visual profesional
- **Semana 3-4**: UI completa con datos mock, UX evaluable
- **Semana 5-6**: App funcional 100% offline con persistencia
- **Semana 7-8**: Sincronización con backend operativa
- **Semana 9-10**: App completa lista para producción

---

## 💡 Recomendaciones Finales

### Prioridades UX para Campo

- Botones grandes (mínimo 48x48dp)
- Contraste alto para legibilidad bajo sol
- Feedback inmediato (animaciones, vibración)
- Modo una mano (controles en zona de pulgar)
- Estados de carga claros

### Consideraciones Técnicas

- Usar Context API para estado global (tema, user, config)
- React Query (opcional) para cacheo de API
- Zod/Yup para validaciones de formularios
- Implementar logs para debugging en campo

### Testing Continuo

- Testear en dispositivo físico desde Fase 1
- Pruebas con datos reales desde Fase 3
- Involucrar usuarios en Fase 2 y 4
