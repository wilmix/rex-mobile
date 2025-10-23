# Plan de Implementación - Rex Mobile
**Proyecto**: App de Gestión de Extintores
**Stack**: Expo SDK 54 + TypeScript + React Native Paper + SQLite
**Metodología**: Desarrollo ágil iterativo con entregas demostrables

---

## 📋 Índice de Fases

- [FASE 0: Setup Inicial](#fase-0-setup-inicial-pre-desarrollo)
- [FASE 1: Fundación Visual y Navegación](#fase-1-fundación-visual-y-navegación)
- [FASE 2: UI Completa con Datos Mock](#fase-2-ui-completa-con-datos-mock)
- [FASE 3: Base de Datos SQLite](#fase-3-base-de-datos-sqlite)
- [FASE 4: Escaneo QR y Cámara](#fase-4-escaneo-qr-y-cámara)
- [FASE 5: Sincronización con Backend](#fase-5-sincronización-con-backend)
- [FASE 6: Impresión en Campo](#fase-6-impresión-en-campo)
- [FASE 7: Optimización y Pulido](#fase-7-optimización-y-pulido)
- [FASE 8: Deploy y Distribución](#fase-8-deploy-y-distribución)

---

## FASE 0: Setup Inicial (Pre-desarrollo)

**Duración**: 1-2 días
**Objetivo**: Configurar entorno de desarrollo y proyecto base

### Tareas

- [ ] **0.1: Verificar herramientas instaladas**
  - [ ] Node.js 18+ instalado
  - [ ] Git configurado
  - [ ] Android Studio instalado (para emulador)
  - [ ] VS Code con extensiones: ESLint, Prettier, React Native Tools

- [ ] **0.2: Crear proyecto Expo**
  ```bash
  npx create-expo-app@latest rex-mobile --template blank-typescript
  cd rex-mobile
  ```

- [ ] **0.3: Instalar dependencias core**
  ```bash
  npx expo install expo-router expo-sqlite react-native-paper
  npx expo install react-native-safe-area-context @react-native-async-storage/async-storage
  npx expo install expo-status-bar expo-haptics
  ```

- [ ] **0.4: Configurar Expo Router**
  - [ ] Crear carpeta `/app`
  - [ ] Actualizar `package.json`:
    ```json
    {
      "main": "expo-router/entry"
    }
    ```
  - [ ] Crear `app/_layout.tsx` (root layout)
  - [ ] Crear `app/index.tsx` (pantalla principal)

- [ ] **0.5: Configurar TypeScript estricto**
  - [ ] Actualizar `tsconfig.json`:
    ```json
    {
      "compilerOptions": {
        "strict": true,
        "noImplicitAny": true,
        "strictNullChecks": true,
        "noUnusedLocals": true,
        "noUnusedParameters": true
      }
    }
    ```

- [ ] **0.6: Configurar Prettier y ESLint**
  ```bash
  npm install --save-dev prettier @typescript-eslint/eslint-plugin @typescript-eslint/parser
  ```
  - [ ] Crear `.prettierrc`:
    ```json
    {
      "semi": true,
      "trailingComma": "es5",
      "singleQuote": true,
      "tabWidth": 2,
      "printWidth": 100
    }
    ```

- [ ] **0.7: Crear estructura de carpetas**
  ```
  rex-mobile/
  ├── app/              # Expo Router screens
  ├── components/       # Componentes reutilizables
  │   ├── ui/
  │   ├── forms/
  │   └── shared/
  ├── services/         # Lógica de negocio
  │   ├── database/
  │   ├── api/
  │   └── storage/
  ├── hooks/            # Custom hooks
  ├── types/            # TypeScript types
  ├── constants/        # Constantes
  ├── utils/            # Utilidades
  └── theme/            # Configuración de tema
  ```

- [ ] **0.8: Inicializar Git y crear primer commit**
  ```bash
  git init
  git add .
  git commit -m "feat: initial project setup with Expo SDK 54"
  ```

- [ ] **0.9: Configurar EAS CLI**
  ```bash
  npm install -g eas-cli
  eas login
  eas init
  ```

- [ ] **0.10: Crear archivo `.env.example`**
  ```
  API_URL=https://api.example.com
  API_KEY=your_api_key_here
  ```

### Entregable Fase 0
✅ Proyecto corre con `npx expo start` sin errores

---

## FASE 1: Fundación Visual y Navegación

**Duración**: 1-1.5 semanas
**Objetivo**: Sistema de navegación completo y tema visual funcional

### 1.1: Configuración de React Native Paper

- [ ] **1.1.1: Crear configuración de tema**
  - [ ] Crear `theme/index.ts`
  - [ ] Definir `lightTheme` extendiendo `MD3LightTheme`
  - [ ] Definir `darkTheme` extendiendo `MD3DarkTheme`
  - [ ] Configurar colores corporativos
  - [ ] Exportar tipo `AppTheme`

- [ ] **1.1.2: Crear ThemeProvider**
  - [ ] Crear `contexts/ThemeContext.tsx`
  - [ ] Implementar state para modo tema: `'light' | 'dark' | 'auto'`
  - [ ] Detectar tema del sistema con `useColorScheme()`
  - [ ] Persistir preferencia en AsyncStorage
  - [ ] Crear hook `useThemeMode()`

- [ ] **1.1.3: Integrar Provider en root layout**
  - [ ] Envolver app en `PaperProvider` con tema dinámico
  - [ ] Agregar `ThemeProvider` personalizado
  - [ ] Configurar `StatusBar` con colores del tema

### 1.2: Estructura de Navegación con Expo Router

- [ ] **1.2.1: Crear navegación por tabs**
  - [ ] Crear `app/(tabs)/_layout.tsx`
  - [ ] Configurar tab "Bandeja" (`index.tsx`)
  - [ ] Configurar tab "Configuración" (`settings.tsx`)
  - [ ] Agregar iconos Material Community Icons

- [ ] **1.2.2: Crear navegación drawer (opcional para esta fase)**
  - [ ] Decidir si usar Drawer o solo Tabs
  - [ ] Si Drawer: crear `app/_layout.tsx` con Drawer navigation
  - [ ] Configurar items del menú

- [ ] **1.2.3: Crear rutas de navegación**
  - [ ] Crear `app/recibo/[id].tsx` (detalle dinámico)
  - [ ] Crear `app/recibo/nuevo.tsx` (nuevo registro)
  - [ ] Crear `app/recibo/editar/[id].tsx` (editar)
  - [ ] Crear `app/about.tsx` (sobre la app)
  - [ ] Crear `app/+not-found.tsx` (404)

### 1.3: Pantallas Base (sin datos reales)

- [ ] **1.3.1: Pantalla Bandeja Principal**
  - [ ] Crear componente base con AppBar
  - [ ] Agregar FAB para "Nuevo Recibo"
  - [ ] Mostrar mensaje "No hay registros" (empty state)
  - [ ] Implementar navegación al presionar FAB

- [ ] **1.3.2: Pantalla Detalle de Recibo**
  - [ ] Crear layout con header
  - [ ] Agregar secciones colapsables (Accordion)
  - [ ] Mostrar placeholder text
  - [ ] Agregar botones: Editar, Anular, Imprimir

- [ ] **1.3.3: Pantalla Nuevo Registro**
  - [ ] Crear form layout básico
  - [ ] Agregar campos vacíos (sin funcionalidad)
  - [ ] Botón "Guardar" (sin acción todavía)
  - [ ] Botón "Cancelar" con navegación back

- [ ] **1.3.4: Pantalla Configuración**
  - [ ] Crear lista de settings
  - [ ] Agregar selector de tema (Light/Dark/Auto)
  - [ ] Guardar preferencia en AsyncStorage
  - [ ] Mostrar versión de la app

- [ ] **1.3.5: Pantalla Sobre la App**
  - [ ] Mostrar logo
  - [ ] Información de versión
  - [ ] Créditos

### 1.4: Componentes UI Compartidos

- [ ] **1.4.1: Crear componente AppBar personalizado**
  - [ ] Props: title, showBack, actions
  - [ ] Integrar con Expo Router navigation

- [ ] **1.4.2: Crear componente EmptyState**
  - [ ] Props: icon, title, description, action
  - [ ] Usar en pantalla de Bandeja

- [ ] **1.4.3: Crear componente LoadingScreen**
  - [ ] ActivityIndicator centrado
  - [ ] Texto opcional

### 1.5: Testing y Refinamiento

- [ ] **1.5.1: Verificar navegación**
  - [ ] Todas las rutas funcionan
  - [ ] Navegación back funciona correctamente
  - [ ] Deep linking funciona (opcional)

- [ ] **1.5.2: Verificar theming**
  - [ ] Cambio de tema funciona en todas las pantallas
  - [ ] Preferencia persiste al cerrar app
  - [ ] Modo auto detecta tema del sistema

- [ ] **1.5.3: Testing en dispositivo real**
  - [ ] Instalar en Android físico
  - [ ] Verificar rendimiento
  - [ ] Verificar UI touch targets (min 56dp)

### Entregable Fase 1
✅ App navegable con tema profesional, lista para demo a stakeholders

---

## FASE 2: UI Completa con Datos Mock

**Duración**: 1.5-2 semanas
**Objetivo**: Diseño visual definitivo con datos realistas (sin persistencia)

### 2.1: Definir Tipos TypeScript

- [ ] **2.1.1: Crear tipos de dominio**
  - [ ] Crear `types/recibo.ts`:
    ```typescript
    export interface Recibo {
      id: number;
      folio: string;
      clienteNombre: string;
      clienteTelefono: string | null;
      clienteUbicacion: string | null;
      fechaCreacion: string;
      fechaModificacion: string;
      estado: EstadoRecibo;
      synced: boolean;
    }

    export type EstadoRecibo = 'pendiente' | 'sincronizado' | 'anulado';

    export type ReciboCreate = Omit<Recibo, 'id' | 'fechaCreacion' | 'fechaModificacion' | 'synced'>;
    export type ReciboUpdate = Partial<ReciboCreate>;
    ```

- [ ] **2.1.2: Crear tipos para extintores**
  - [ ] Crear `types/extintor.ts`:
    ```typescript
    export interface Extintor {
      id: number;
      reciboId: number;
      codigo: string;
      tipo: string;
      capacidad: string;
      marca: string;
      estado: EstadoExtintor;
      observaciones?: string;
    }

    export type EstadoExtintor = 'prestamo' | 'trabajado' | 'entregado';
    ```

- [ ] **2.1.3: Crear tipos para campos parametrizables**
  - [ ] Crear `types/campo-config.ts` para definir esquema de formularios dinámicos

### 2.2: Crear Datos Mock

- [ ] **2.2.1: Crear mock data**
  - [ ] Crear `data/mock-recibos.ts` con 20-30 registros de ejemplo
  - [ ] Crear `data/mock-extintores.ts` con extintores asociados
  - [ ] Incluir diferentes estados y fechas

- [ ] **2.2.2: Crear servicio mock**
  - [ ] Crear `services/mock/MockDataService.ts`
  - [ ] Métodos: `getRecibos()`, `getReciboById()`, `getExtintoresByReciboId()`
  - [ ] Simular delay de red con `setTimeout` (300ms)

### 2.3: Componentes UI Principales

- [ ] **2.3.1: Componente ReciboCard**
  - [ ] Crear `components/recibo/ReciboCard.tsx`
  - [ ] Mostrar: folio, cliente, fecha, estado
  - [ ] Badge de estado (colores según estado)
  - [ ] Icono de sync si no está sincronizado
  - [ ] onPress para navegar a detalle
  - [ ] Diseño optimizado para touch (min height 72dp)

- [ ] **2.3.2: Componente EstadoBadge**
  - [ ] Props: estado, size
  - [ ] Colores: pendiente (naranja), sincronizado (verde), anulado (gris)

- [ ] **2.3.3: Componente ExtintorCard**
  - [ ] Mostrar: código, tipo, capacidad, marca
  - [ ] Badge de estado del extintor
  - [ ] Opcional: botón eliminar (solo UI)

- [ ] **2.3.4: Componente FormInput (wrapper de TextInput)**
  - [ ] Props: label, value, onChangeText, error, required
  - [ ] Estilo consistente con React Native Paper
  - [ ] Validación visual

### 2.4: Implementar Pantalla Bandeja (con datos mock)

- [ ] **2.4.1: Implementar lista de recibos**
  - [ ] Usar FlatList con ReciboCard
  - [ ] Cargar datos del servicio mock
  - [ ] Implementar pull-to-refresh (UI funcional)
  - [ ] Loading state durante carga

- [ ] **2.4.2: Implementar búsqueda**
  - [ ] Agregar SearchBar en header
  - [ ] Filtrar por: folio, cliente, ubicación
  - [ ] Debounce de 300ms

- [ ] **2.4.3: Implementar filtros**
  - [ ] Chip filters para estado: Todos, Pendientes, Sincronizados
  - [ ] Filtro por rango de fechas (UI, lógica básica)

- [ ] **2.4.4: Optimizar FlatList**
  - [ ] Implementar `keyExtractor`
  - [ ] `getItemLayout` si items tienen altura fija
  - [ ] `maxToRenderPerBatch={10}`

### 2.5: Implementar Pantalla Detalle (con datos mock)

- [ ] **2.5.1: Layout de cabecera**
  - [ ] Card con información del cliente
  - [ ] Mostrar: nombre, teléfono, ubicación
  - [ ] Badge de estado del recibo
  - [ ] Fecha de creación y modificación

- [ ] **2.5.2: Sección de extintores en préstamo**
  - [ ] List de extintores con estado "prestamo"
  - [ ] Agregar ícono distintivo

- [ ] **2.5.3: Sección de extintores trabajados**
  - [ ] List de extintores con estado "trabajado"
  - [ ] Mostrar observaciones si existen

- [ ] **2.5.4: Menú de acciones**
  - [ ] Botón "Editar" (navega a editar)
  - [ ] Botón "Anular" (muestra Dialog de confirmación)
  - [ ] Botón "Imprimir" (muestra Toast "Próximamente")
  - [ ] Botones grandes (min height 56dp)

### 2.6: Implementar Formulario Nuevo/Editar Registro

- [ ] **2.6.1: Instalar validación de formularios**
  ```bash
  npx expo install zod react-hook-form @hookform/resolvers
  ```

- [ ] **2.6.2: Crear esquema de validación con Zod**
  - [ ] Crear `schemas/recibo.schema.ts`
  - [ ] Validaciones: folio requerido, teléfono formato, etc.

- [ ] **2.6.3: Implementar formulario con react-hook-form**
  - [ ] Sección cabecera: cliente, teléfono, ubicación
  - [ ] Integrar con Zod resolver
  - [ ] Mostrar errores de validación

- [ ] **2.6.4: Formulario de extintores (dinámico)**
  - [ ] Botón "Agregar Extintor"
  - [ ] Lista dinámica de extintores (useFieldArray)
  - [ ] Campos: código, tipo, capacidad, marca, observaciones
  - [ ] Botón "Quitar" en cada item

- [ ] **2.6.5: Implementar acciones del formulario**
  - [ ] Botón "Guardar" → validar y mostrar datos en console.log
  - [ ] Botón "Cancelar" → Dialog de confirmación si hay cambios
  - [ ] Feedback visual (Snackbar): "Recibo guardado" (simulado)
  - [ ] Haptic feedback en botón guardar

### 2.7: Estados de Carga y Vacíos

- [ ] **2.7.1: Crear componente LoadingState**
  - [ ] ActivityIndicator + texto
  - [ ] Usar en todas las pantallas con datos

- [ ] **2.7.2: Crear componente ErrorState**
  - [ ] Ícono, mensaje, botón "Reintentar"

- [ ] **2.7.3: Refinar EmptyState**
  - [ ] Diferentes mensajes según contexto
  - [ ] Acciones sugeridas

### 2.8: Testing y Refinamiento

- [ ] **2.8.1: Testing funcional**
  - [ ] Navegación completa funciona
  - [ ] Búsqueda filtra correctamente
  - [ ] Formularios validan correctamente
  - [ ] Todos los estados visuales correctos

- [ ] **2.8.2: Testing UX en dispositivo real**
  - [ ] Todos los botones táctiles (min 56dp)
  - [ ] Touch feedback en todos los elementos interactivos
  - [ ] Formularios usables con una mano

- [ ] **2.8.3: Revisar accesibilidad básica**
  - [ ] Labels en inputs
  - [ ] accessibilityLabel en iconos

### Entregable Fase 2
✅ App visualmente completa y funcional (sin persistencia)
✅ Demostrable a usuarios finales para feedback UX

---

## FASE 3: Base de Datos SQLite

**Duración**: 1-1.5 semanas
**Objetivo**: Persistencia local completa, CRUD funcional offline

### 3.1: Diseño de Base de Datos

- [ ] **3.1.1: Crear esquema SQL**
  - [ ] Crear `services/database/schema.ts`:
    ```sql
    CREATE TABLE IF NOT EXISTS recibos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      folio TEXT NOT NULL UNIQUE,
      cliente_nombre TEXT NOT NULL,
      cliente_telefono TEXT,
      cliente_ubicacion TEXT,
      fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
      fecha_modificacion DATETIME DEFAULT CURRENT_TIMESTAMP,
      estado TEXT DEFAULT 'pendiente',
      synced INTEGER DEFAULT 0,
      deleted_at DATETIME NULL
    );

    CREATE TABLE IF NOT EXISTS extintores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      recibo_id INTEGER NOT NULL,
      codigo TEXT NOT NULL,
      tipo TEXT NOT NULL,
      capacidad TEXT NOT NULL,
      marca TEXT NOT NULL,
      estado TEXT DEFAULT 'trabajado',
      observaciones TEXT,
      FOREIGN KEY (recibo_id) REFERENCES recibos(id) ON DELETE CASCADE
    );
    ```

- [ ] **3.1.2: Crear índices**
  ```sql
  CREATE INDEX IF NOT EXISTS idx_recibos_folio ON recibos(folio);
  CREATE INDEX IF NOT EXISTS idx_recibos_estado ON recibos(estado);
  CREATE INDEX IF NOT EXISTS idx_recibos_synced ON recibos(synced);
  CREATE INDEX IF NOT EXISTS idx_recibos_deleted ON recibos(deleted_at);
  CREATE INDEX IF NOT EXISTS idx_extintores_recibo ON extintores(recibo_id);
  ```

### 3.2: Inicialización de Base de Datos

- [ ] **3.2.1: Crear servicio de inicialización**
  - [ ] Crear `services/database/init.ts`
  - [ ] Función `initializeDatabase(db: SQLiteDatabase)`
  - [ ] Configurar PRAGMA journal_mode = WAL
  - [ ] Configurar PRAGMA foreign_keys = ON
  - [ ] Ejecutar schema creation

- [ ] **3.2.2: Integrar SQLiteProvider en app**
  - [ ] Modificar `app/_layout.tsx`
  - [ ] Envolver en `<SQLiteProvider databaseName="rex_mobile.db" onInit={initializeDatabase}>`

- [ ] **3.2.3: Crear sistema de migraciones (básico)**
  - [ ] Crear tabla `migrations` para tracking
  - [ ] Función para ejecutar migraciones futuras

### 3.3: Repository Pattern - ReciboRepository

- [ ] **3.3.1: Crear ReciboRepository**
  - [ ] Crear `services/database/repositories/ReciboRepository.ts`
  - [ ] Constructor recibe `SQLiteDatabase`

- [ ] **3.3.2: Implementar método getAll()**
  ```typescript
  async getAll(): Promise<Recibo[]> {
    return await this.db.getAllAsync<Recibo>(
      'SELECT * FROM recibos WHERE deleted_at IS NULL ORDER BY fecha_creacion DESC'
    );
  }
  ```

- [ ] **3.3.3: Implementar método getById(id)**
  ```typescript
  async getById(id: number): Promise<Recibo | null> {
    return await this.db.getFirstAsync<Recibo>(
      'SELECT * FROM recibos WHERE id = ? AND deleted_at IS NULL',
      id
    );
  }
  ```

- [ ] **3.3.4: Implementar método create(data)**
  ```typescript
  async create(data: ReciboCreate): Promise<number> {
    const result = await this.db.runAsync(
      `INSERT INTO recibos (folio, cliente_nombre, cliente_telefono, cliente_ubicacion, estado)
       VALUES (?, ?, ?, ?, ?)`,
      data.folio, data.clienteNombre, data.clienteTelefono, data.clienteUbicacion, data.estado
    );
    return result.lastInsertRowId;
  }
  ```

- [ ] **3.3.5: Implementar método update(id, data)**

- [ ] **3.3.6: Implementar método softDelete(id)**
  ```typescript
  async softDelete(id: number): Promise<void> {
    await this.db.runAsync(
      'UPDATE recibos SET deleted_at = CURRENT_TIMESTAMP, estado = ? WHERE id = ?',
      'anulado', id
    );
  }
  ```

- [ ] **3.3.7: Implementar métodos de búsqueda y filtrado**
  - [ ] `searchByQuery(query: string): Promise<Recibo[]>`
  - [ ] `filterByEstado(estado: EstadoRecibo): Promise<Recibo[]>`
  - [ ] `getPendingSync(): Promise<Recibo[]>`

### 3.4: Repository Pattern - ExtintorRepository

- [ ] **3.4.1: Crear ExtintorRepository**
  - [ ] Crear `services/database/repositories/ExtintorRepository.ts`

- [ ] **3.4.2: Implementar métodos CRUD**
  - [ ] `getAll(): Promise<Extintor[]>`
  - [ ] `getById(id: number): Promise<Extintor | null>`
  - [ ] `getByReciboId(reciboId: number): Promise<Extintor[]>`
  - [ ] `create(data: ExtintorCreate): Promise<number>`
  - [ ] `update(id: number, data: ExtintorUpdate): Promise<void>`
  - [ ] `delete(id: number): Promise<void>` (hard delete OK para extintores)

### 3.5: Custom Hook para Database

- [ ] **3.5.1: Crear hook useDatabase**
  - [ ] Crear `hooks/useDatabase.ts`
  ```typescript
  export function useDatabase() {
    const db = useSQLiteContext();

    const repositories = useMemo(
      () => ({
        recibos: new ReciboRepository(db),
        extintores: new ExtintorRepository(db),
      }),
      [db]
    );

    return repositories;
  }
  ```

- [ ] **3.5.2: Crear hook useRecibos (abstracción de alto nivel)**
  ```typescript
  export function useRecibos() {
    const { recibos } = useDatabase();
    const [data, setData] = useState<Recibo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const refresh = async () => {
      try {
        setLoading(true);
        const result = await recibos.getAll();
        setData(result);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => { refresh(); }, []);

    return { data, loading, error, refresh };
  }
  ```

### 3.6: Integrar Database con UI

- [ ] **3.6.1: Actualizar Bandeja Principal**
  - [ ] Reemplazar mock data con `useRecibos()`
  - [ ] Implementar pull-to-refresh real con `refresh()`
  - [ ] Manejar estados: loading, error, empty

- [ ] **3.6.2: Actualizar Pantalla Detalle**
  - [ ] Cargar recibo desde DB con `getById()`
  - [ ] Cargar extintores asociados
  - [ ] Loading state durante carga

- [ ] **3.6.3: Actualizar Formulario Nuevo Recibo**
  - [ ] onSubmit → llamar `recibos.create()`
  - [ ] Crear extintores asociados
  - [ ] Transacción SQL para atomicidad
  - [ ] Navegar a detalle después de guardar
  - [ ] Mostrar Snackbar de éxito/error

- [ ] **3.6.4: Actualizar Formulario Editar**
  - [ ] Pre-llenar datos desde DB
  - [ ] onSubmit → llamar `recibos.update()`
  - [ ] Actualizar extintores (delete + insert nuevos)

- [ ] **3.6.5: Implementar Anular Recibo**
  - [ ] Dialog de confirmación
  - [ ] Llamar `recibos.softDelete(id)`
  - [ ] Navegar back y refresh lista

### 3.7: Implementar Búsqueda y Filtros con DB

- [ ] **3.7.1: Actualizar búsqueda**
  - [ ] Usar query SQL con LIKE para búsqueda
  - [ ] Optimizar con índices

- [ ] **3.7.2: Actualizar filtros**
  - [ ] Filtro por estado → query SQL con WHERE
  - [ ] Combinar múltiples filtros

### 3.8: Testing y Depuración

- [ ] **3.8.1: Testing CRUD completo**
  - [ ] Crear recibo → verificar en DB
  - [ ] Editar recibo → verificar cambios persisten
  - [ ] Anular recibo → verificar soft delete
  - [ ] Cerrar app y reabrir → datos persisten

- [ ] **3.8.2: Testing de relaciones**
  - [ ] Crear recibo con múltiples extintores
  - [ ] Verificar CASCADE en delete

- [ ] **3.8.3: Testing de búsqueda y filtros**
  - [ ] Búsqueda devuelve resultados correctos
  - [ ] Filtros funcionan correctamente

- [ ] **3.8.4: Verificar rendimiento**
  - [ ] Insertar 100+ recibos de prueba
  - [ ] Verificar scroll suave en lista
  - [ ] Verificar queries rápidas (<100ms)

### Entregable Fase 3
✅ App funciona 100% offline con persistencia completa
✅ CRUD completo de recibos y extintores

---

## FASE 4: Escaneo QR y Cámara

**Duración**: 1 semana
**Objetivo**: Escaneo de códigos QR/barras para pre-llenado de formularios

### 4.1: Configuración de Cámara

- [ ] **4.1.1: Instalar dependencias**
  ```bash
  npx expo install expo-camera
  ```

- [ ] **4.1.2: Configurar permisos**
  - [ ] Actualizar `app.json`:
    ```json
    {
      "expo": {
        "plugins": [
          [
            "expo-camera",
            {
              "cameraPermission": "Allow $(PRODUCT_NAME) to access your camera for scanning QR codes."
            }
          ]
        ]
      }
    }
    ```

### 4.2: Crear Pantalla de Escaneo

- [ ] **4.2.1: Crear componente BarcodeScannerScreen**
  - [ ] Crear `app/scanner.tsx`
  - [ ] Solicitar permisos con `useCameraPermissions()`
  - [ ] Renderizar `<CameraView>` con barcode scanning

- [ ] **4.2.2: Diseñar UI del scanner**
  - [ ] Overlay con guías de escaneo (marco)
  - [ ] Instrucciones: "Apunta al código QR"
  - [ ] Botón "Cancelar" en esquina
  - [ ] Feedback visual cuando detecta código

- [ ] **4.2.3: Implementar detección de códigos**
  ```typescript
  <CameraView
    onBarcodeScanned={handleBarCodeScanned}
    barcodeScannerSettings={{
      barcodeTypes: ['qr', 'code128', 'ean13'],
    }}
    style={StyleSheet.absoluteFillObject}
  />
  ```

### 4.3: Parseo y Validación de Datos QR

- [ ] **4.3.1: Crear servicio de parseo**
  - [ ] Crear `services/qr/QRParser.ts`
  - [ ] Función `parseExtintorQR(data: string): ExtintorQRData | null`
  - [ ] Validar formato esperado

- [ ] **4.3.2: Definir formato de QR esperado**
  - [ ] Documentar estructura de QR de extintores
  - [ ] Ejemplo: `EXT|ABC123|PQS|6KG|KIDDE`

- [ ] **4.3.3: Manejar QR inválidos**
  - [ ] Mostrar Alert si QR no es válido
  - [ ] Opción "Intentar de nuevo" o "Entrada manual"
  - [ ] Vibración de error

### 4.4: Integración con Formulario

- [ ] **4.4.1: Agregar botón "Escanear" en formulario**
  - [ ] Botón junto a cada campo de extintor
  - [ ] Navegar a `/scanner` con parámetro de retorno

- [ ] **4.4.2: Implementar navegación con params**
  ```typescript
  router.push({
    pathname: '/scanner',
    params: { returnTo: '/recibo/nuevo', fieldIndex: '0' }
  });
  ```

- [ ] **4.4.3: Pre-llenar campos desde QR escaneado**
  - [ ] Recibir datos de scanner via params o context
  - [ ] Rellenar automáticamente: código, tipo, capacidad, marca
  - [ ] Feedback visual (campo se ilumina)
  - [ ] Haptic feedback de éxito

### 4.5: Escaneo Múltiple

- [ ] **4.5.1: Modo "Escaneo continuo"**
  - [ ] Opción para escanear varios extintores seguidos
  - [ ] Contador: "Extintores escaneados: 3"
  - [ ] Botón "Finalizar" para volver al formulario

- [ ] **4.5.2: Cola de extintores escaneados**
  - [ ] Guardar array de extintores escaneados
  - [ ] Pasar al formulario al finalizar
  - [ ] Agregar todos a la lista de extintores

### 4.6: Manejo de Errores y Edge Cases

- [ ] **4.6.1: Permisos denegados**
  - [ ] Mostrar pantalla con instrucciones para habilitar
  - [ ] Botón "Abrir Configuración" (Linking)
  - [ ] Fallback: "Continuar sin escanear"

- [ ] **4.6.2: Cámara no disponible**
  - [ ] Detectar error de hardware
  - [ ] Mostrar mensaje y opción de entrada manual

- [ ] **4.6.3: QR duplicado**
  - [ ] Detectar si código ya fue escaneado
  - [ ] Mostrar Alert de confirmación

### 4.7: UX y Feedback

- [ ] **4.7.1: Sonido al escanear (opcional)**
  - [ ] Usar `expo-av` para reproducir beep
  - [ ] Configuración para deshabilitar sonido

- [ ] **4.7.2: Vibración al escanear**
  - [ ] `Haptics.notificationAsync(NotificationFeedbackType.Success)`

- [ ] **4.7.3: Animación de confirmación**
  - [ ] Flash verde cuando escanea exitosamente
  - [ ] Checkmark animado

### 4.8: Testing

- [ ] **4.8.1: Generar QRs de prueba**
  - [ ] Crear herramienta web simple para generar QRs
  - [ ] Imprimir varios QRs de prueba

- [ ] **4.8.2: Testing funcional**
  - [ ] Escanear QR válido → pre-llena correctamente
  - [ ] Escanear QR inválido → muestra error
  - [ ] Escanear múltiples QRs → todos se agregan
  - [ ] Cancelar escaneo → vuelve al formulario

- [ ] **4.8.3: Testing en condiciones reales**
  - [ ] Probar con luz baja
  - [ ] Probar con QRs pequeños/grandes
  - [ ] Probar con códigos de barras

### Entregable Fase 4
✅ Escaneo de QR funcional con pre-llenado de formularios
✅ UX optimizada para uso en campo

---

## FASE 5: Sincronización con Backend

**Duración**: 1.5-2 semanas
**Objetivo**: Sincronización bidireccional con API REST

### 5.1: Setup de Red y Detección de Conexión

- [ ] **5.1.1: Instalar dependencias**
  ```bash
  npx expo install @react-native-community/netinfo axios
  npm install @tanstack/react-query
  ```

- [ ] **5.1.2: Configurar cliente HTTP (Axios)**
  - [ ] Crear `services/api/client.ts`
  - [ ] Configurar baseURL desde env
  - [ ] Configurar headers por defecto
  - [ ] Configurar timeout (30s)

- [ ] **5.1.3: Crear interceptors**
  - [ ] Request interceptor: agregar token de autenticación
  - [ ] Response interceptor: manejar errores 401, 500, etc.
  - [ ] Logging de requests en desarrollo

### 5.2: TanStack Query Configuration

- [ ] **5.2.1: Crear QueryClient**
  - [ ] Crear `services/api/queryClient.ts`:
    ```typescript
    export const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 5 * 60 * 1000, // 5 min
          retry: 3,
          retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
        },
      },
    });
    ```

- [ ] **5.2.2: Integrar QueryClientProvider**
  - [ ] Envolver app en `app/_layout.tsx`

### 5.3: API Client - Endpoints

- [ ] **5.3.1: Crear servicio de API de recibos**
  - [ ] Crear `services/api/reciboApi.ts`
  - [ ] `fetchRecibos(): Promise<Recibo[]>`
  - [ ] `fetchReciboById(id: number): Promise<Recibo>`
  - [ ] `createRecibo(data: ReciboCreate): Promise<Recibo>`
  - [ ] `updateRecibo(id: number, data: ReciboUpdate): Promise<Recibo>`
  - [ ] `deleteRecibo(id: number): Promise<void>`

- [ ] **5.3.2: Crear servicio de configuración**
  - [ ] `fetchCamposConfig(): Promise<CampoConfig[]>`
  - [ ] Cachear configuración en AsyncStorage

### 5.4: Sistema de Sincronización Bidireccional

- [ ] **5.4.1: Crear servicio de sincronización**
  - [ ] Crear `services/sync/SyncService.ts`
  - [ ] Método `syncPendingRecibos(): Promise<SyncResult>`
  - [ ] Método `downloadRecibosFromServer(): Promise<void>`

- [ ] **5.4.2: Implementar lógica de sincronización**
  ```typescript
  async syncPendingRecibos() {
    // 1. Obtener recibos locales con synced = 0
    const pendingRecibos = await reciboRepo.getPendingSync();

    // 2. Para cada recibo:
    for (const recibo of pendingRecibos) {
      try {
        // 3. Enviar a servidor
        const serverRecibo = await reciboApi.createRecibo(recibo);

        // 4. Marcar como sincronizado
        await reciboRepo.markAsSynced(recibo.id);

        // 5. Actualizar con ID del servidor si aplica
        // await reciboRepo.updateServerId(recibo.id, serverRecibo.id);
      } catch (error) {
        // 6. Loggear error, continuar con siguiente
        logger.error('Error syncing recibo', { id: recibo.id, error });
      }
    }
  }
  ```

- [ ] **5.4.3: Implementar sincronización automática**
  - [ ] Detectar cambio de conexión con NetInfo
  - [ ] Trigger sync cuando recupera conexión
  - [ ] Evitar sync simultáneo (flag `isSyncing`)

### 5.5: Background Sync

- [ ] **5.5.1: Crear hook useBackgroundSync**
  ```typescript
  export function useBackgroundSync() {
    const [isSyncing, setIsSyncing] = useState(false);
    const netInfo = useNetInfo();

    useEffect(() => {
      if (netInfo.isConnected && !isSyncing) {
        syncInBackground();
      }
    }, [netInfo.isConnected]);

    async function syncInBackground() {
      setIsSyncing(true);
      try {
        await syncService.syncPendingRecibos();
      } finally {
        setIsSyncing(false);
      }
    }
  }
  ```

- [ ] **5.5.2: Integrar en app root**
  - [ ] Llamar `useBackgroundSync()` en `_layout.tsx`

### 5.6: Indicadores de Estado de Sincronización

- [ ] **5.6.1: Badge de recibos pendientes**
  - [ ] Mostrar count de registros no sincronizados
  - [ ] En tab bar o app bar

- [ ] **5.6.2: Indicador de sincronización activa**
  - [ ] Spinner pequeño en header durante sync
  - [ ] Texto: "Sincronizando..."

- [ ] **5.6.3: Toast/Snackbar de resultados**
  - [ ] "X recibos sincronizados exitosamente"
  - [ ] "Error al sincronizar, se reintentará automáticamente"

### 5.7: Gestión de Configuración Parametrizable

- [ ] **5.7.1: Fetch de configuración al inicio**
  - [ ] Cargar configuración de campos en splash/load inicial
  - [ ] Guardar en AsyncStorage

- [ ] **5.7.2: Crear servicio de configuración**
  - [ ] `ConfigService.getCampos(): Promise<CampoConfig[]>`
  - [ ] Cachear por 24 horas
  - [ ] Actualizar en background

- [ ] **5.7.3: Renderizado dinámico de formularios**
  - [ ] Componente `DynamicForm` que lee configuración
  - [ ] Renderizar campos según tipo: text, number, select, date
  - [ ] Validaciones según configuración

### 5.8: Manejo de Conflictos (básico)

- [ ] **5.8.1: Estrategia "Server Wins"**
  - [ ] Si hay conflicto, datos del servidor prevalecen
  - [ ] Loggear conflictos para revisión

- [ ] **5.8.2: Timestamps para detección**
  - [ ] Usar `fecha_modificacion` para comparar
  - [ ] Si local > server, avisar al usuario

### 5.9: Testing

- [ ] **5.9.1: Testing con API mock**
  - [ ] Usar MSW (Mock Service Worker) o json-server
  - [ ] Simular respuestas exitosas y errores

- [ ] **5.9.2: Testing offline → online**
  - [ ] Crear recibo sin conexión
  - [ ] Activar conexión → verificar sync automático
  - [ ] Verificar recibo marcado como sincronizado

- [ ] **5.9.3: Testing de reintentos**
  - [ ] Simular error 500 del servidor
  - [ ] Verificar exponential backoff funciona

- [ ] **5.9.4: Testing de configuración**
  - [ ] Cambiar configuración en servidor
  - [ ] Verificar app actualiza esquema de formulario

### Entregable Fase 5
✅ Sincronización bidireccional funcional
✅ App funciona offline y sincroniza automáticamente al reconectar

---

## FASE 6: Impresión en Campo

**Duración**: 1 semana
**Objetivo**: Generar e imprimir recibos en campo

### 6.1: Setup de Impresión

- [ ] **6.1.1: Instalar dependencias**
  ```bash
  npx expo install expo-print expo-sharing
  ```

- [ ] **6.1.2: (Opcional) Bluetooth printer**
  ```bash
  npm install react-native-bluetooth-escpos-printer
  ```

### 6.2: Templates HTML de Recibos

- [ ] **6.2.1: Crear template HTML**
  - [ ] Crear `services/print/templates/reciboTemplate.ts`
  - [ ] HTML con estilos inline (para PDF)
  - [ ] Incluir: logo, datos cliente, tabla de extintores

- [ ] **6.2.2: Función de generación de HTML**
  ```typescript
  export function generateReciboHTML(recibo: Recibo, extintores: Extintor[]): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial; padding: 20px; }
            .header { text-align: center; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Recibo de Servicio</h1>
            <p>Folio: ${recibo.folio}</p>
          </div>
          <!-- ... más contenido ... -->
        </body>
      </html>
    `;
  }
  ```

- [ ] **6.2.3: Soporte para logo corporativo**
  - [ ] Convertir logo a base64
  - [ ] Embeber en template HTML

### 6.3: Servicio de Impresión

- [ ] **6.3.1: Crear PrintService**
  - [ ] Crear `services/print/PrintService.ts`
  - [ ] Método `printRecibo(recibo: Recibo, extintores: Extintor[]): Promise<void>`
  - [ ] Método `generatePDF(recibo: Recibo, extintores: Extintor[]): Promise<string>` (retorna URI)

- [ ] **6.3.2: Implementar impresión con expo-print**
  ```typescript
  async printRecibo(recibo: Recibo, extintores: Extintor[]) {
    const html = generateReciboHTML(recibo, extintores);
    await Print.printAsync({ html });
  }
  ```

- [ ] **6.3.3: Implementar generación de PDF**
  ```typescript
  async generatePDF(recibo: Recibo, extintores: Extintor[]) {
    const html = generateReciboHTML(recibo, extintores);
    const { uri } = await Print.printToFileAsync({ html });
    return uri;
  }
  ```

### 6.4: UI de Impresión

- [ ] **6.4.1: Crear pantalla de preview**
  - [ ] Crear `app/recibo/print/[id].tsx`
  - [ ] Renderizar WebView con HTML del recibo
  - [ ] Botones: "Imprimir", "Guardar PDF", "Compartir"

- [ ] **6.4.2: Implementar botón de impresión en detalle**
  - [ ] Botón "Imprimir" en pantalla de detalle
  - [ ] Navegar a pantalla de preview

### 6.5: Opciones de Exportación

- [ ] **6.5.1: Guardar como PDF**
  - [ ] Generar PDF con `Print.printToFileAsync()`
  - [ ] Guardar en carpeta de documentos
  - [ ] Mostrar Snackbar: "PDF guardado en Documentos"

- [ ] **6.5.2: Compartir vía WhatsApp/Email**
  - [ ] Usar `expo-sharing` para compartir PDF
  ```typescript
  const pdfUri = await printService.generatePDF(recibo, extintores);
  await Sharing.shareAsync(pdfUri, {
    mimeType: 'application/pdf',
    dialogTitle: 'Compartir Recibo',
  });
  ```

- [ ] **6.5.3: Opciones de impresión**
  - [ ] Dialog con opciones: Imprimir, Guardar PDF, Compartir
  - [ ] Configurar orientación (portrait/landscape)

### 6.6: (Opcional) Impresoras Bluetooth Térmicas

- [ ] **6.6.1: Detectar impresoras Bluetooth**
  - [ ] Listar dispositivos Bluetooth disponibles
  - [ ] Guardar impresora seleccionada en AsyncStorage

- [ ] **6.6.2: Formatear recibo para impresora térmica**
  - [ ] Template simplificado (texto plano)
  - [ ] Comandos ESC/POS para formato

- [ ] **6.6.3: Implementar impresión Bluetooth**
  - [ ] Conectar a impresora guardada
  - [ ] Enviar datos formateados
  - [ ] Manejar errores de conexión

### 6.7: Testing

- [ ] **6.7.1: Testing de generación de PDF**
  - [ ] Generar PDF → abrir y verificar contenido
  - [ ] Verificar logo se muestra correctamente
  - [ ] Verificar todos los datos están presentes

- [ ] **6.7.2: Testing de impresión**
  - [ ] Imprimir en impresora física (si disponible)
  - [ ] Verificar formato correcto

- [ ] **6.7.3: Testing de compartir**
  - [ ] Compartir vía WhatsApp → verificar PDF se adjunta
  - [ ] Compartir vía Email → verificar PDF se adjunta

### Entregable Fase 6
✅ Sistema de impresión funcional
✅ Generación de PDF y compartir vía WhatsApp/Email

---

## FASE 7: Optimización y Pulido

**Duración**: 1-1.5 semanas
**Objetivo**: Rendimiento óptimo y UX refinada

### 7.1: Optimización de Rendimiento

- [ ] **7.1.1: Optimizar FlatList**
  - [ ] Implementar `getItemLayout` (si items de altura fija)
  - [ ] Configurar `removeClippedSubviews={true}` en Android
  - [ ] `maxToRenderPerBatch={10}`
  - [ ] `windowSize={10}`

- [ ] **7.1.2: Memoización de componentes**
  - [ ] Usar `React.memo()` en ReciboCard, ExtintorCard
  - [ ] Usar `useMemo()` para cálculos costosos
  - [ ] Usar `useCallback()` para callbacks pasados como props

- [ ] **7.1.3: Debounce en búsqueda**
  - [ ] Implementar hook `useDebounce(value, delay)`
  - [ ] Aplicar a SearchBar (300ms)

- [ ] **7.1.4: Optimizar queries SQL**
  - [ ] Verificar uso de índices con EXPLAIN QUERY PLAN
  - [ ] Agregar índices faltantes

- [ ] **7.1.5: Lazy loading de imágenes (si aplica)**
  - [ ] Usar `FastImage` si hay imágenes
  - [ ] Implementar placeholders

### 7.2: Mantenimiento de Datos

- [ ] **7.2.1: Crear pantalla de gestión de almacenamiento**
  - [ ] Crear `app/storage-management.tsx`
  - [ ] Mostrar espacio usado por DB
  - [ ] Mostrar cantidad de recibos totales, sincronizados, pendientes

- [ ] **7.2.2: Implementar limpieza de datos**
  - [ ] Opción: "Eliminar recibos sincronizados de hace más de X meses"
  - [ ] Dialog de confirmación
  - [ ] Progress bar durante limpieza

- [ ] **7.2.3: Exportación de datos**
  - [ ] Exportar recibos a CSV/JSON
  - [ ] Opción de respaldo local

- [ ] **7.2.4: Alertas de espacio bajo**
  - [ ] Detectar espacio disponible en dispositivo
  - [ ] Mostrar alerta si < 100MB disponibles

### 7.3: Refinamiento UX

- [ ] **7.3.1: Animaciones suaves**
  - [ ] Animaciones de transición entre pantallas
  - [ ] Fade in/out en modals
  - [ ] Slide animations en listas

- [ ] **7.3.2: Feedback táctil mejorado**
  - [ ] Haptic feedback en todas las acciones importantes
  - [ ] Diferentes tipos según acción (success, warning, error)

- [ ] **7.3.3: Gestos intuitivos**
  - [ ] Swipe to delete en lista de recibos (opcional)
  - [ ] Pull to refresh en todas las listas
  - [ ] Long press para opciones rápidas

- [ ] **7.3.4: Mensajes de error amigables**
  - [ ] Reemplazar mensajes técnicos con texto user-friendly
  - [ ] Agregar ilustraciones/iconos a error states

### 7.4: Accesibilidad

- [ ] **7.4.1: Labels y hints**
  - [ ] Agregar `accessibilityLabel` a todos los botones
  - [ ] `accessibilityHint` para acciones complejas

- [ ] **7.4.2: Contraste de colores**
  - [ ] Verificar ratio de contraste WCAG AA (4.5:1)
  - [ ] Ajustar colores si necesario

- [ ] **7.4.3: Tamaños de fuente**
  - [ ] Respetar ajustes del sistema
  - [ ] Soportar fuentes grandes

### 7.5: Logging y Monitoreo

- [ ] **7.5.1: Implementar logger robusto**
  - [ ] Crear `utils/logger.ts` con niveles: debug, info, warn, error
  - [ ] Enviar logs críticos a servicio remoto (opcional)

- [ ] **7.5.2: Error boundary**
  - [ ] Implementar ErrorBoundary global
  - [ ] Pantalla de error amigable
  - [ ] Botón "Reiniciar app"

- [ ] **7.5.3: Crash reporting (opcional)**
  - [ ] Integrar Sentry o similar
  - [ ] Capturar errores no manejados

### 7.6: Testing Final

- [ ] **7.6.1: Testing de rendimiento**
  - [ ] Cargar 500+ recibos → verificar scroll suave
  - [ ] Búsqueda con 500+ registros → verificar respuesta rápida
  - [ ] Sincronización de 50+ recibos → verificar no bloquea UI

- [ ] **7.6.2: Testing de almacenamiento**
  - [ ] Llenar DB hasta 50MB → verificar funciona correctamente
  - [ ] Limpiar datos → verificar libera espacio

- [ ] **7.6.3: Testing UX**
  - [ ] Todas las animaciones son suaves (60fps)
  - [ ] Haptic feedback funciona en todas las acciones
  - [ ] Mensajes de error son claros

- [ ] **7.6.4: Testing con usuarios reales**
  - [ ] Beta con 3-5 técnicos de campo
  - [ ] Recopilar feedback
  - [ ] Iterar sobre problemas encontrados

### Entregable Fase 7
✅ App optimizada para rendimiento
✅ UX pulida y profesional
✅ Feedback de usuarios reales incorporado

---

## FASE 8: Deploy y Distribución

**Duración**: 3-5 días
**Objetivo**: Build de producción y distribución a usuarios

### 8.1: Preparación para Producción

- [ ] **8.1.1: Actualizar versión en app.json**
  ```json
  {
    "expo": {
      "version": "1.0.0",
      "android": {
        "versionCode": 1
      }
    }
  }
  ```

- [ ] **8.1.2: Configurar íconos y splash screen**
  - [ ] Diseñar ícono de app (1024x1024)
  - [ ] Configurar adaptive icon para Android
  - [ ] Diseñar splash screen

- [ ] **8.1.3: Configurar app.json para producción**
  - [ ] Nombre de app definitivo
  - [ ] Package name: `com.empresa.rexmobile`
  - [ ] Permisos mínimos necesarios
  - [ ] Orientación: portrait

- [ ] **8.1.4: Limpiar código**
  - [ ] Remover console.logs innecesarios
  - [ ] Remover código comentado
  - [ ] Remover dependencias no usadas

### 8.2: Configuración de EAS Build

- [ ] **8.2.1: Crear eas.json**
  ```json
  {
    "build": {
      "development": {
        "developmentClient": true,
        "distribution": "internal"
      },
      "preview": {
        "distribution": "internal",
        "android": {
          "buildType": "apk"
        }
      },
      "production": {
        "android": {
          "buildType": "app-bundle"
        }
      }
    }
  }
  ```

- [ ] **8.2.2: Configurar credenciales**
  ```bash
  eas credentials
  ```
  - [ ] Generar keystore de Android (si no existe)

### 8.3: Build de Producción

- [ ] **8.3.1: Build preview (APK)**
  ```bash
  eas build --platform android --profile preview
  ```
  - [ ] Descargar APK
  - [ ] Instalar en dispositivos de prueba
  - [ ] Testing final

- [ ] **8.3.2: Build de producción (AAB)**
  ```bash
  eas build --platform android --profile production
  ```
  - [ ] Descargar AAB para Play Store

### 8.4: Distribución Interna (Pre-Play Store)

- [ ] **8.4.1: Distribución vía EAS**
  - [ ] Crear release channel
  - [ ] Compartir link de instalación con equipo

- [ ] **8.4.2: Distribución vía Firebase App Distribution (opcional)**
  - [ ] Configurar Firebase proyecto
  - [ ] Subir APK
  - [ ] Invitar testers

### 8.5: Configuración de OTA Updates

- [ ] **8.5.1: Configurar expo-updates**
  - [ ] Actualizar `app.json`:
    ```json
    {
      "expo": {
        "updates": {
          "url": "https://u.expo.dev/[project-id]"
        }
      }
    }
    ```

- [ ] **8.5.2: Publicar update inicial**
  ```bash
  eas update --branch production --message "Initial release"
  ```

- [ ] **8.5.3: Configurar canales de updates**
  - [ ] Canal production
  - [ ] Canal staging (para testing)

### 8.6: Preparación para Google Play Store (Opcional)

- [ ] **8.6.1: Crear cuenta de desarrollador Google Play**
  - [ ] Pagar fee de $25 (una vez)

- [ ] **8.6.2: Crear listado de app**
  - [ ] Título de app
  - [ ] Descripción corta y larga
  - [ ] Screenshots (mínimo 2, máximo 8)
  - [ ] Gráfico destacado (1024x500)

- [ ] **8.6.3: Configurar política de privacidad**
  - [ ] Crear documento de política de privacidad
  - [ ] Hospedar en URL pública

- [ ] **8.6.4: Subir AAB a Play Console**
  - [ ] Track: Internal testing / Closed testing / Open testing
  - [ ] Subir AAB
  - [ ] Completar cuestionario de contenido

- [ ] **8.6.5: Enviar para revisión**
  - [ ] Esperar aprobación de Google (1-3 días)

### 8.7: Documentación

- [ ] **8.7.1: Documentación de usuario**
  - [ ] Manual de usuario (PDF)
  - [ ] Video tutorial (opcional)
  - [ ] FAQ

- [ ] **8.7.2: Documentación técnica**
  - [ ] README.md actualizado
  - [ ] Guía de desarrollo para futuros devs
  - [ ] Documentación de API (si aplica)

### 8.8: Plan de Soporte

- [ ] **8.8.1: Configurar canal de soporte**
  - [ ] Email de soporte
  - [ ] WhatsApp de soporte (opcional)

- [ ] **8.8.2: Monitoreo post-lanzamiento**
  - [ ] Revisar logs de errores diariamente (primera semana)
  - [ ] Responder a feedback de usuarios

### Entregable Fase 8
✅ APK/AAB de producción
✅ App distribuida a usuarios finales
✅ Sistema de OTA updates configurado
✅ (Opcional) App publicada en Play Store

---

## 📊 Resumen de Progreso

### Checklist General

- [ ] FASE 0: Setup Inicial (1-2 días)
- [ ] FASE 1: Fundación Visual y Navegación (1-1.5 semanas)
- [ ] FASE 2: UI Completa con Datos Mock (1.5-2 semanas)
- [ ] FASE 3: Base de Datos SQLite (1-1.5 semanas)
- [ ] FASE 4: Escaneo QR y Cámara (1 semana)
- [ ] FASE 5: Sincronización con Backend (1.5-2 semanas)
- [ ] FASE 6: Impresión en Campo (1 semana)
- [ ] FASE 7: Optimización y Pulido (1-1.5 semanas)
- [ ] FASE 8: Deploy y Distribución (3-5 días)

### Hitos Demostrables

- [ ] **Semana 1-2**: App navegable con tema profesional
- [ ] **Semana 3-4**: UI completa con datos mock, UX evaluable
- [ ] **Semana 5-6**: App funcional 100% offline con persistencia
- [ ] **Semana 7**: Escaneo QR funcional
- [ ] **Semana 8-9**: Sincronización con backend operativa
- [ ] **Semana 10**: Impresión funcional
- [ ] **Semana 11**: App optimizada y pulida
- [ ] **Semana 11-12**: App en producción

---

## 🎯 Métricas de Éxito

### Técnicas
- [ ] App inicia en < 3 segundos
- [ ] Lista de 500+ recibos scroll a 60fps
- [ ] Búsqueda responde en < 200ms
- [ ] Sincronización en background sin bloquear UI
- [ ] 0 crashes en testing con usuarios reales

### UX
- [ ] 90%+ de satisfacción de usuarios
- [ ] Tiempo promedio de creación de recibo < 2 minutos
- [ ] 0 quejas sobre botones pequeños/difíciles de tocar
- [ ] Usuarios pueden usar app sin capacitación

### Negocio
- [ ] 100% de recibos sincronizados correctamente
- [ ] 0 pérdida de datos
- [ ] Reducción de 50%+ en tiempo de registro vs. método anterior

---

**Documento creado**: Octubre 2025
**Última actualización**: Octubre 2025
**Versión**: 1.0
**Status**: Ready para implementación
