# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Rex Mobile** - Fire Extinguisher Management App for Field Technicians
- React Native + Expo SDK 54 mobile application
- Offline-first architecture for Android devices
- Material Design 3 UI (React Native Paper 5.14)
- Local SQLite database with cloud synchronization
- **New React Native Architecture enabled** (`newArchEnabled: true`)

## Development Commands

### Starting Development
```bash
# Start Expo development server
npm start

# Run on Android device/emulator
npm run android

# Start with cache cleared
npm start -- --clear
```

### Code Quality
```bash
# TypeScript type checking (no script - run directly)
npx tsc --noEmit

# Format code with Prettier (no script - run directly)
npx prettier --write "**/*.{ts,tsx,js,jsx,json}"
```

### Dependency Management
```bash
# Update dependencies to compatible versions
npx expo install --fix

# Install specific Expo package
npx expo install <package-name>
```

## Architecture Overview

### Technology Stack
- **Expo SDK 54** - React Native framework with managed workflow
- **Expo Router 6** - File-based routing system
- **React Native Paper 5.14** - Material Design 3 component library
- **expo-sqlite 16** - Local SQLite database
- **TypeScript** - Strict type checking enabled
- **AsyncStorage 2.2** - Key-value storage for preferences

### Directory Structure
```
rex-mobile/
├── app/                    # Expo Router screens (file-based routing)
│   ├── (tabs)/            # Tab navigation group
│   ├── recibo/            # Receipt management screens
│   │   ├── [id].tsx       # Dynamic route for receipt detail
│   │   └── nuevo.tsx      # New receipt form
│   ├── _layout.tsx        # Root layout with providers
│   └── +not-found.tsx     # 404 error screen
├── components/            # Reusable React components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   └── shared/           # Shared components
├── services/             # Business logic and services
│   ├── database/         # SQLite repositories
│   ├── api/              # API client & sync logic
│   └── storage/          # AsyncStorage utilities
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
├── constants/            # App-wide constants
├── utils/                # Helper functions
└── theme/                # React Native Paper theme config
```

## Core Architectural Patterns

### Offline-First Design
- **Local SQLite is the source of truth** - All CRUD operations work offline
- **Background synchronization** - Sync to backend when connected
- **Optimistic UI updates** - Update UI immediately, sync later
- **Conflict resolution** - Handle sync conflicts gracefully

### Repository Pattern for Data Access
All database operations go through repository classes:

```typescript
// services/database/repositories/ReciboRepository.ts
export class ReciboRepository {
  constructor(private db: SQLiteDatabase) {}

  async getAll(): Promise<Recibo[]> { /* ... */ }
  async getById(id: number): Promise<Recibo | null> { /* ... */ }
  async create(data: ReciboCreate): Promise<number> { /* ... */ }
  async update(id: number, data: ReciboUpdate): Promise<void> { /* ... */ }
  async softDelete(id: number): Promise<void> { /* ... */ }
  async getPendingSync(): Promise<Recibo[]> { /* ... */ }
}

// Usage in components via custom hook
function MyScreen() {
  const { recibos } = useDatabase();
  const data = await recibos.getAll();
}
```

### File-Based Routing (Expo Router 6)
- Route structure mirrors the `/app` directory
- Dynamic routes use `[param].tsx` syntax
- Route groups use `(groupName)/` syntax
- Type-safe navigation with `router` and `useLocalSearchParams`

## Critical Implementation Guidelines

### Database (expo-sqlite 16)

**Initialize with WAL mode:**
```typescript
await db.execAsync(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
`);
```

**Always use soft deletes:**
- Include `deleted_at DATETIME NULL` column in all tables
- Never hard delete records
- Filter queries: `WHERE deleted_at IS NULL`

**Track sync status:**
- Add `synced INTEGER DEFAULT 0` column
- Query pending records: `WHERE synced = 0`
- Update after successful sync: `UPDATE ... SET synced = 1`

**Create indexes for queried fields:**
```sql
CREATE INDEX idx_recibos_estado ON recibos(estado);
CREATE INDEX idx_recibos_synced ON recibos(synced);
```

### UI/UX for Field Use

**Touch Targets:**
- Minimum button height: **56dp** (not 48dp)
- Use large, easy-to-tap controls for field conditions
- Consider users wearing gloves

**Visual Feedback:**
- Loading states for all async operations (`ActivityIndicator`)
- Success/error notifications (`Snackbar`)
- Haptic feedback for important actions (`expo-haptics`)

**Theme Support:**
- Support both light and dark themes
- High contrast for outdoor visibility
- Use Material Design 3 theme system from React Native Paper

### TypeScript Standards

**Strict mode is enabled** - All strict compiler options are ON
- No implicit `any` types
- Null checks enforced
- Unused variables/parameters not allowed

**Type Definitions:**
```typescript
// types/recibo.ts
export interface Recibo {
  id: number;
  folio: string;
  clienteNombre: string;
  estado: 'pendiente' | 'sincronizado' | 'anulado';
  synced: boolean;
  deletedAt: string | null;
}

export type ReciboCreate = Omit<Recibo, 'id' | 'synced' | 'deletedAt'>;
export type ReciboUpdate = Partial<ReciboCreate>;
```

**Component Props:**
```typescript
interface MyComponentProps {
  data: Recibo[];
  onPress: (id: number) => void;
  loading?: boolean;  // Optional with default
}

export function MyComponent({ data, onPress, loading = false }: MyComponentProps) {
  // ...
}
```

### Navigation (Expo Router 6)

**Type-safe navigation:**
```typescript
import { router, useLocalSearchParams } from 'expo-router';

// Navigate to routes
router.push('/recibo/nuevo');
router.push({ pathname: '/recibo/[id]', params: { id: '123' } });
router.back();

// Get route params
const { id } = useLocalSearchParams<{ id: string }>();
```

### State Management

**Context API for global state:**
- Theme preferences
- User authentication
- App configuration from backend

**Custom hooks for feature logic:**
```typescript
// hooks/useRecibos.ts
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

**Local state for UI:**
- Form inputs, modal visibility, temporary UI state
- Use `useState` for component-specific state

## Design Principles

Follow these principles (see `.github/copilot-instructions.md` for detailed examples):

- **KISS** - Keep code simple and understandable
- **DRY** - Extract repeated logic into hooks/services
- **SOLID** - Single responsibility, dependency inversion via repositories
- **YAGNI** - Don't implement features until needed

## Common Anti-Patterns to Avoid

**Don't:**
- ❌ Mutate state: `data.push(item)` → Use: `setData([...data, item])`
- ❌ Use `any` types → Use explicit types
- ❌ Magic strings: `if (status === 'pendiente')` → Use constants
- ❌ Hard delete records → Use soft delete with `deleted_at`
- ❌ Queries without indexes on searched fields

## Project Status

🚧 **Phase 0: Initial Setup** - Foundation being established

Development follows an 8-phase approach:
1. Foundation & navigation structure
2. Complete UI with mock data
3. SQLite database integration
4. QR code scanning
5. Backend synchronization
6. Field printing
7. Optimization & polish
8. Production deployment

Refer to `docs/PLAN_DESARROLLO.md` for phase details and `.github/copilot-instructions.md` for comprehensive coding standards and examples.

## Additional Resources

- Project documentation in `/docs` directory
- GitHub Copilot instructions in `.github/copilot-instructions.md` (comprehensive coding standards)
- README.md for project overview
