# GitHub Copilot Instructions - Rex Mobile

## 🎯 Información del Proyecto

**Proyecto**: App de Gestión de Extintores (Rex Mobile)  
**Plataforma**: Android (React Native + Expo)  
**Entorno de Desarrollo**: Windows 11 con PowerShell (pwsh)  
**Stack Principal**:
- React Native + Expo SDK
- Expo Router (navegación file-based)
- React Native Paper (Material Design 3)
- expo-sqlite (base de datos local)
- TypeScript

---

## 📐 Principios de Desarrollo

### KISS (Keep It Simple, Stupid)
- Escribir código simple y comprensible
- Evitar sobre-ingeniería y abstracciones innecesarias
- Preferir soluciones directas sobre complejas
- Cada función debe hacer una cosa y hacerla bien

### DRY (Don't Repeat Yourself)
- Extraer lógica repetida en funciones/hooks reutilizables
- Crear componentes compartidos para UI común
- Usar constantes para valores repetidos
- Implementar servicios para lógica de negocio compartida

### SOLID Principles

#### Single Responsibility Principle (SRP)
- Cada componente/función debe tener una única responsabilidad
- Separar lógica de negocio de presentación
- Usar custom hooks para lógica reutilizable

#### Open/Closed Principle (OCP)
- Diseñar componentes extensibles sin modificar código existente
- Usar props para customización
- Implementar composición sobre herencia

#### Liskov Substitution Principle (LSP)
- Mantener contratos consistentes en componentes similares
- Respetar interfaces y tipos de TypeScript

#### Interface Segregation Principle (ISP)
- Crear interfaces específicas y pequeñas
- Evitar props opcionales excesivos
- Separar concerns en tipos diferentes

#### Dependency Inversion Principle (DIP)
- Depender de abstracciones (interfaces/tipos) no de implementaciones concretas
- Usar dependency injection donde sea necesario
- Implementar Repository Pattern para acceso a datos

---

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas

```
rex-mobile/
├── app/                    # Expo Router screens (file-based routing)
│   ├── (tabs)/            # Tab navigation group
│   │   ├── index.tsx      # Bandeja principal
│   │   └── settings.tsx   # Configuración
│   ├── recibo/
│   │   ├── [id].tsx       # Detalle de recibo (dynamic route)
│   │   └── nuevo.tsx      # Nuevo registro
│   ├── _layout.tsx        # Root layout
│   └── +not-found.tsx     # 404 screen
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes UI básicos
│   ├── forms/            # Componentes de formularios
│   └── shared/           # Componentes compartidos
├── services/             # Lógica de negocio y servicios
│   ├── database/         # Servicios de SQLite
│   ├── api/              # Cliente API y sincronización
│   └── storage/          # Almacenamiento local
├── hooks/                # Custom React hooks
├── types/                # TypeScript types e interfaces
├── constants/            # Constantes y configuración
├── utils/                # Utilidades y helpers
└── theme/                # Configuración de tema (React Native Paper)
```

---

## 🎨 Buenas Prácticas - React Native Paper

### Theming

```typescript
// theme/index.ts
import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#007AFF',
    secondary: '#5856D6',
    // Colores corporativos
  },
  roundness: 8, // Bordes redondeados consistentes
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#0A84FF',
    secondary: '#5E5CE6',
  },
  roundness: 8,
};

// Extender tipos de TypeScript
export type AppTheme = typeof lightTheme;
export const useAppTheme = () => useTheme<AppTheme>();
```

### Uso de Componentes

```typescript
// Siempre usar componentes de React Native Paper para UI consistente
import { Button, Card, TextInput, Portal, Modal } from 'react-native-paper';

// Botones grandes para uso en campo (min 48x48dp)
<Button
  mode="contained"
  onPress={handleSubmit}
  style={{ minHeight: 56 }}
  contentStyle={{ paddingVertical: 8 }}
>
  Guardar Registro
</Button>

// Cards para lista de items
<Card mode="elevated" style={{ marginVertical: 8 }}>
  <Card.Title title="Recibo #1234" subtitle="Cliente: Acme Corp" />
  <Card.Content>{/* ... */}</Card.Content>
  <Card.Actions>{/* ... */}</Card.Actions>
</Card>
```

---

## 🗄️ Buenas Prácticas - SQLite (expo-sqlite)

### Inicialización de Base de Datos

```typescript
// services/database/init.ts
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';

export async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS recibos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      folio TEXT NOT NULL UNIQUE,
      cliente_nombre TEXT NOT NULL,
      cliente_telefono TEXT,
      ubicacion TEXT,
      fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
      fecha_modificacion DATETIME DEFAULT CURRENT_TIMESTAMP,
      estado TEXT DEFAULT 'pendiente', -- pendiente, sincronizado, anulado
      synced INTEGER DEFAULT 0,
      deleted_at DATETIME NULL
    );

    CREATE INDEX IF NOT EXISTS idx_recibos_estado ON recibos(estado);
    CREATE INDEX IF NOT EXISTS idx_recibos_synced ON recibos(synced);
    CREATE INDEX IF NOT EXISTS idx_recibos_folio ON recibos(folio);
  `);
}

// App wrapper
export default function App() {
  return (
    <SQLiteProvider databaseName="rex_mobile.db" onInit={initializeDatabase}>
      <RootLayout />
    </SQLiteProvider>
  );
}
```

### Repository Pattern

```typescript
// services/database/repositories/ReciboRepository.ts
import { SQLiteDatabase } from 'expo-sqlite';
import { Recibo, ReciboCreate, ReciboUpdate } from '@/types/recibo';

export class ReciboRepository {
  constructor(private db: SQLiteDatabase) {}

  async getAll(): Promise<Recibo[]> {
    return await this.db.getAllAsync<Recibo>(
      'SELECT * FROM recibos WHERE deleted_at IS NULL ORDER BY fecha_creacion DESC'
    );
  }

  async getById(id: number): Promise<Recibo | null> {
    return await this.db.getFirstAsync<Recibo>(
      'SELECT * FROM recibos WHERE id = ? AND deleted_at IS NULL',
      id
    );
  }

  async create(data: ReciboCreate): Promise<number> {
    const result = await this.db.runAsync(
      `INSERT INTO recibos (folio, cliente_nombre, cliente_telefono, ubicacion)
       VALUES (?, ?, ?, ?)`,
      data.folio,
      data.clienteNombre,
      data.clienteTelefono,
      data.ubicacion
    );
    return result.lastInsertRowId;
  }

  async update(id: number, data: ReciboUpdate): Promise<void> {
    await this.db.runAsync(
      `UPDATE recibos 
       SET cliente_nombre = ?, cliente_telefono = ?, ubicacion = ?,
           fecha_modificacion = CURRENT_TIMESTAMP
       WHERE id = ?`,
      data.clienteNombre,
      data.clienteTelefono,
      data.ubicacion,
      id
    );
  }

  async softDelete(id: number): Promise<void> {
    await this.db.runAsync(
      'UPDATE recibos SET deleted_at = CURRENT_TIMESTAMP, estado = ? WHERE id = ?',
      'anulado',
      id
    );
  }

  async getPendingSync(): Promise<Recibo[]> {
    return await this.db.getAllAsync<Recibo>(
      'SELECT * FROM recibos WHERE synced = 0 AND deleted_at IS NULL'
    );
  }

  async markAsSynced(id: number): Promise<void> {
    await this.db.runAsync(
      'UPDATE recibos SET synced = 1 WHERE id = ?',
      id
    );
  }
}
```

### Custom Hook para Database

```typescript
// hooks/useDatabase.ts
import { useSQLiteContext } from 'expo-sqlite';
import { useMemo } from 'react';
import { ReciboRepository } from '@/services/database/repositories/ReciboRepository';

export function useDatabase() {
  const db = useSQLiteContext();

  const repositories = useMemo(
    () => ({
      recibos: new ReciboRepository(db),
      // Otros repositories...
    }),
    [db]
  );

  return repositories;
}

// Uso en componentes
function BandejaScreen() {
  const { recibos } = useDatabase();
  const [data, setData] = useState([]);

  useEffect(() => {
    recibos.getAll().then(setData);
  }, []);

  return <FlatList data={data} {...props} />;
}
```

---

## 🧭 Buenas Prácticas - Expo Router

### Navegación File-Based

```typescript
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#007AFF' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Bandeja',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="inbox" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Configuración',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cog" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

### Dynamic Routes y Type-Safe Navigation

```typescript
// app/recibo/[id].tsx
import { useLocalSearchParams, router } from 'expo-router';

export default function ReciboDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const handleEdit = () => {
    router.push({
      pathname: '/recibo/editar/[id]',
      params: { id }
    });
  };

  return (
    <View>
      <Text>Recibo ID: {id}</Text>
      <Button onPress={handleEdit}>Editar</Button>
    </View>
  );
}

// Navegación programática type-safe
import { router } from 'expo-router';

// Push (agrega a stack)
router.push('/recibo/nuevo');
router.push({ pathname: '/recibo/[id]', params: { id: '123' } });

// Replace (reemplaza actual)
router.replace('/login');

// Navigate (navega con stack handling inteligente)
router.navigate('/settings');

// Volver
router.back();
```

---

## 📱 Buenas Prácticas - UX para Uso en Campo

### Componentes Táctiles

```typescript
// Botones grandes (mínimo 48x48dp, ideal 56dp)
<Button
  mode="contained"
  style={{ minHeight: 56 }}
  contentStyle={{ paddingVertical: 12 }}
>
  Acción Principal
</Button>

// Contraste alto para legibilidad
<Text style={{ 
  fontSize: 16,
  fontWeight: '600',
  color: theme.colors.onSurface,
  textShadowColor: 'rgba(0,0,0,0.1)',
  textShadowRadius: 1
}}>
  Información Importante
</Text>
```

### Feedback Inmediato

```typescript
import { Snackbar } from 'react-native-paper';
import * as Haptics from 'expo-haptics';

const handleSuccess = async () => {
  await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  setSnackbarVisible(true);
};

<Snackbar
  visible={snackbarVisible}
  onDismiss={() => setSnackbarVisible(false)}
  duration={3000}
  action={{ label: 'OK', onPress: () => {} }}
>
  Recibo guardado exitosamente
</Snackbar>
```

### Loading States

```typescript
import { ActivityIndicator } from 'react-native-paper';

function DataScreen() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 16 }}>Cargando datos...</Text>
      </View>
    );
  }

  return <Content />;
}
```

---

## 🔧 Buenas Prácticas - TypeScript

### Type Safety Estricto

```typescript
// tsconfig.json debe incluir:
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

### Definir Tipos Explícitos

```typescript
// types/recibo.ts
export interface Recibo {
  id: number;
  folio: string;
  clienteNombre: string;
  clienteTelefono: string | null;
  ubicacion: string | null;
  fechaCreacion: string;
  fechaModificacion: string;
  estado: 'pendiente' | 'sincronizado' | 'anulado';
  synced: boolean;
  deletedAt: string | null;
}

export type ReciboCreate = Omit<Recibo, 'id' | 'fechaCreacion' | 'fechaModificacion' | 'synced' | 'deletedAt'>;
export type ReciboUpdate = Partial<ReciboCreate>;

// Usar tipos en lugar de interfaces cuando sea posible para unions
export type EstadoRecibo = 'pendiente' | 'sincronizado' | 'anulado';
```

### Props Types para Componentes

```typescript
// components/ReciboCard.tsx
interface ReciboCardProps {
  recibo: Recibo;
  onPress: (id: number) => void;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  disabled?: boolean;
}

export function ReciboCard({ 
  recibo, 
  onPress, 
  onEdit, 
  onDelete,
  disabled = false 
}: ReciboCardProps) {
  return (
    <Card onPress={() => onPress(recibo.id)}>
      {/* ... */}
    </Card>
  );
}
```

---

## 🔄 Buenas Prácticas - Gestión de Estado

### Context API para Estado Global

```typescript
// contexts/ThemeContext.tsx
import { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark' | 'auto';

interface ThemeContextType {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('auto');

  const isDark = themeMode === 'auto' 
    ? systemColorScheme === 'dark'
    : themeMode === 'dark';

  const setThemeMode = async (mode: ThemeMode) => {
    setThemeModeState(mode);
    await AsyncStorage.setItem('theme_mode', mode);
  };

  useEffect(() => {
    AsyncStorage.getItem('theme_mode').then((mode) => {
      if (mode) setThemeModeState(mode as ThemeMode);
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useThemeMode = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useThemeMode must be used within ThemeProvider');
  return context;
};
```

### Custom Hooks para Lógica Reutilizable

```typescript
// hooks/useRecibos.ts
import { useState, useEffect } from 'react';
import { useDatabase } from './useDatabase';
import { Recibo } from '@/types/recibo';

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

  useEffect(() => {
    refresh();
  }, []);

  return { data, loading, error, refresh };
}
```

---

## 🧪 Testing y Debugging

### Console Logs Estructurados

```typescript
// utils/logger.ts
const isDevelopment = __DEV__;

export const logger = {
  info: (message: string, data?: any) => {
    if (isDevelopment) {
      console.log(`[INFO] ${message}`, data);
    }
  },
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${message}`, error);
  },
  debug: (message: string, data?: any) => {
    if (isDevelopment) {
      console.debug(`[DEBUG] ${message}`, data);
    }
  },
};

// Uso
logger.info('Recibo guardado', { id: 123 });
logger.error('Error al sincronizar', error);
```

---

## 🪟 Comandos PowerShell Comunes

```powershell
# Iniciar proyecto Expo
npx expo start

# Limpiar caché
npx expo start --clear

# Ejecutar en Android
npx expo start --android

# Build para producción (local)
eas build --platform android --profile production

# Actualizar dependencias
npx expo install --fix

# TypeScript check
npx tsc --noEmit

# Prettier format
npx prettier --write "**/*.{ts,tsx,js,jsx,json}"
```

---

## 📦 Dependencias Recomendadas

### Core Dependencies
```json
{
  "expo": "~54.0.0",
  "expo-router": "~4.0.0",
  "react-native-paper": "^5.12.0",
  "expo-sqlite": "~15.0.0",
  "react-native-safe-area-context": "^4.12.0"
}
```

### Dev Dependencies
```json
{
  "typescript": "^5.3.0",
  "@types/react": "~18.2.0",
  "prettier": "^3.0.0",
  "eslint": "^8.0.0"
}
```

### Utilidades
```json
{
  "expo-haptics": "~15.0.0",
  "expo-camera": "~16.0.0",
  "expo-barcode-scanner": "~14.0.0",
  "expo-print": "~14.0.0",
  "@react-native-async-storage/async-storage": "^2.0.0"
}
```

---

## ✅ Checklist para Nuevas Features

- [ ] Componente sigue principios SOLID
- [ ] Código es DRY (no repetitivo)
- [ ] Implementación es simple (KISS)
- [ ] Tipos de TypeScript definidos
- [ ] Manejo de errores implementado
- [ ] Loading states incluidos
- [ ] UI optimizada para uso táctil (botones 56dp min)
- [ ] Feedback visual implementado
- [ ] Funciona offline
- [ ] Tested en dispositivo Android real
- [ ] Logs de debug agregados
- [ ] Comentarios en código complejo

---

## 🚨 Errores Comunes a Evitar

### ❌ NO HACER:

```typescript
// Mutación directa de state
data.push(newItem); // ❌

// Any types
const handleData = (data: any) => {} // ❌

// Strings mágicos
if (status === 'pendiente') {} // ❌

// Props drilling excesivo
<Component user={user} theme={theme} config={config} /> // ❌

// Queries sin índices
SELECT * FROM recibos WHERE cliente_nombre LIKE '%search%' // ❌
```

### ✅ HACER:

```typescript
// Inmutabilidad
setData([...data, newItem]); // ✅

// Tipos explícitos
const handleData = (data: Recibo[]) => {} // ✅

// Constantes
const STATUS = { PENDING: 'pendiente' } as const;
if (status === STATUS.PENDING) {} // ✅

// Context/Hooks para estado compartido
const { user, theme, config } = useAppContext(); // ✅

// Índices en búsquedas frecuentes
CREATE INDEX idx_recibos_cliente ON recibos(cliente_nombre); // ✅
```

---

## 📚 Recursos Adicionales

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Paper Docs](https://callstack.github.io/react-native-paper/)
- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [SQLite Best Practices](https://www.sqlite.org/bestpractice.html)

---

## 🎓 Sugerencias de Principios Adicionales

### YAGNI (You Aren't Gonna Need It)
- No implementar funcionalidad hasta que sea necesaria
- Evitar sobre-optimización prematura
- Mantener el código simple hasta que la complejidad esté justificada

### Separation of Concerns
- Separar UI de lógica de negocio
- Usar custom hooks para lógica reutilizable
- Mantener componentes enfocados en presentación

### Composition Over Inheritance
- Preferir composición de componentes sobre herencia
- Usar props y children para extender funcionalidad
- Crear componentes pequeños y componibles

### Fail Fast
- Validar datos en el punto de entrada
- Lanzar errores descriptivos temprano
- Usar TypeScript strict mode

### Progressive Enhancement
- Diseñar para offline-first
- Agregar features online como mejoras
- Garantizar experiencia base funcional sin red

---

**Última actualización**: Octubre 2025  
**Versión**: 1.0.0
