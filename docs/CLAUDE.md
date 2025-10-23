# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Rex Mobile** - Fire Extinguisher Management App for Android
- React Native + Expo SDK mobile application
- Offline-first architecture for field technicians
- Material Design 3 UI (React Native Paper)
- Local SQLite database with cloud synchronization

## Development Commands

### Starting Development
```bash
# Start Expo development server
npx expo start

# Start with cache cleared
npx expo start --clear

# Run on Android device/emulator
npx expo start --android
```

### Code Quality
```bash
# TypeScript type checking
npx tsc --noEmit

# Format code with Prettier
npx prettier --write "**/*.{ts,tsx,js,jsx,json}"
```

### Production Build
```bash
# Build Android APK/AAB
eas build --platform android --profile production

# Update dependencies
npx expo install --fix
```

## Architecture Overview

### Core Technology Stack
- **React Native + Expo**: Cross-platform mobile framework
- **Expo Router (~4.0)**: File-based routing system
- **React Native Paper (~5.12)**: Material Design 3 components
- **expo-sqlite (~15.0)**: Local SQLite database
- **TypeScript**: Type-safe development

### Directory Structure
```
rex-mobile/
├── app/                    # Expo Router screens (file-based routing)
│   ├── (tabs)/            # Tab navigation group
│   ├── recibo/            # Receipt-related screens
│   │   ├── [id].tsx       # Dynamic route for receipt detail
│   │   └── nuevo.tsx      # New receipt form
│   ├── _layout.tsx        # Root layout with providers
│   └── +not-found.tsx     # 404 screen
├── components/            # Reusable React components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   └── shared/           # Shared components
├── services/             # Business logic layer
│   ├── database/         # SQLite services & repositories
│   ├── api/              # API client & synchronization
│   └── storage/          # Local storage utilities
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
├── constants/            # App-wide constants
├── utils/                # Helper functions
└── theme/                # React Native Paper theme config
```

### Design Patterns

**Repository Pattern for Data Access**
- All database operations go through repository classes
- Repositories injected via custom hooks (`useDatabase()`)
- Enables clean separation of data layer from UI components

**Offline-First Architecture**
- Local SQLite is source of truth
- All operations work without network
- Background sync when connected
- Optimistic UI updates

**Type-Safe Navigation**
- File-based routing via Expo Router
- Dynamic routes with TypeScript-safe params
- Programmatic navigation via `router` object

## Key Implementation Guidelines

### Database Layer (expo-sqlite)

**Always initialize with WAL mode and foreign keys:**
```typescript
await db.execAsync(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
`);
```

**Use Repository Pattern:**
- Create repository classes in `services/database/repositories/`
- Inject via `useDatabase()` hook
- Methods: `getAll()`, `getById()`, `create()`, `update()`, `softDelete()`
- Include indexes for frequently queried fields

**Soft Delete Pattern:**
- Never hard delete records (use `deleted_at` timestamp)
- Filter out deleted records in queries: `WHERE deleted_at IS NULL`

### UI/UX Requirements (Field Use)

**Touch Targets:**
- Minimum button height: 56dp (not 48dp)
- Use `contentStyle={{ paddingVertical: 12 }}` for better tap areas
- All interactive elements must be easily tappable with gloves

**Visibility:**
- High contrast for outdoor readability
- Support both light and dark themes
- Text shadows for critical information

**Feedback:**
- Haptic feedback for important actions (`expo-haptics`)
- Visual loading states for all async operations
- Snackbar notifications for success/error states

### React Native Paper Components

**Theming:**
- Extend `MD3LightTheme` and `MD3DarkTheme`
- Define custom type: `export type AppTheme = typeof lightTheme`
- Use `useAppTheme()` hook instead of generic `useTheme()`
- Set consistent `roundness: 8` across themes

**Preferred Components:**
- `Card` with `mode="elevated"` for list items
- `Button` with `mode="contained"` for primary actions
- `Portal` + `Modal` for dialogs
- `Snackbar` for transient messages
- `ActivityIndicator` for loading states

### State Management

**Context API for Global State:**
- Theme preferences (`ThemeContext`)
- User authentication state
- App configuration from API

**Custom Hooks for Feature Logic:**
- Encapsulate data fetching: `useRecibos()`, `useExtintores()`
- Include loading, error, and refresh states
- Return typed data arrays

**Local State for UI:**
- Form inputs, modals, temporary UI state
- Use `useState` for component-specific state

### TypeScript Standards

**Strict Mode Enabled:**
- All `strict` compiler options are ON
- No implicit `any` types allowed
- Explicit return types for functions

**Type Definitions:**
- Define interfaces in `types/` directory
- Use `Omit<>`, `Partial<>`, `Pick<>` for derived types
- Create union types for status enums: `type Estado = 'pendiente' | 'sincronizado' | 'anulado'`

**Component Props:**
- Always define explicit props interfaces
- Use optional props sparingly with sensible defaults
- Export prop types for reusability

### Navigation (Expo Router)

**File-Based Routing:**
- Route structure mirrors `/app` directory
- Group routes with `(groupName)/`
- Dynamic segments with `[param].tsx`

**Type-Safe Navigation:**
```typescript
import { router, useLocalSearchParams } from 'expo-router';

// Navigate
router.push('/recibo/nuevo');
router.push({ pathname: '/recibo/[id]', params: { id: '123' } });

// Get params
const { id } = useLocalSearchParams<{ id: string }>();
```

### Synchronization Strategy

**Background Sync:**
- Track sync status with `synced` field (0/1)
- Queue pending records in `getPendingSync()` query
- Exponential backoff for retry attempts
- Network state monitoring via `expo-netinfo`

**Configuration Updates:**
- Fetch parametrizable field configs from API
- Cache in AsyncStorage
- Rebuild form schemas dynamically

## Design Principles

### KISS (Keep It Simple, Stupid)
- Write simple, understandable code
- Avoid over-engineering and unnecessary abstractions
- Prefer direct solutions over complex ones

### DRY (Don't Repeat Yourself)
- Extract repeated logic into hooks/services
- Create shared components for common UI patterns
- Use constants for repeated values

### SOLID Principles
- **Single Responsibility**: Each component/function has one job
- **Open/Closed**: Extend via props, not modification
- **Liskov Substitution**: Maintain consistent contracts
- **Interface Segregation**: Small, specific interfaces
- **Dependency Inversion**: Depend on abstractions (Repository Pattern)

### YAGNI (You Aren't Gonna Need It)
- Don't implement features until needed
- Avoid premature optimization
- Keep code simple until complexity is justified

## Common Anti-Patterns to Avoid

**Don't:**
- ❌ Mutate state directly: `data.push(newItem)`
- ❌ Use `any` types: `const handleData = (data: any) => {}`
- ❌ Use magic strings: `if (status === 'pendiente')`
- ❌ Excessive props drilling (use Context instead)
- ❌ Queries without indexes on searched fields
- ❌ Hard delete database records (use soft delete)

**Do:**
- ✅ Immutable updates: `setData([...data, newItem])`
- ✅ Explicit types: `const handleData = (data: Recibo[]) => {}`
- ✅ Constants: `const STATUS = { PENDING: 'pendiente' } as const`
- ✅ Context/hooks for shared state
- ✅ Create indexes: `CREATE INDEX idx_recibos_cliente ON recibos(cliente_nombre)`
- ✅ Soft delete: `UPDATE recibos SET deleted_at = CURRENT_TIMESTAMP`

## Development Environment

**Platform:** Windows 11 with PowerShell (pwsh)
**Target:** Android devices and emulators
**Testing:** Always test on physical devices (field conditions)

## Project Status

This is a greenfield project currently in the planning phase. The development follows an 8-phase approach:

1. **Phase 1**: Foundation & Navigation (visual structure)
2. **Phase 2**: Complete UI with mock data
3. **Phase 3**: SQLite database integration
4. **Phase 4**: QR code scanning
5. **Phase 5**: Backend synchronization
6. **Phase 6**: Field printing capabilities
7. **Phase 7**: Optimization & polish
8. **Phase 8**: Production deployment

Refer to `PLAN_DESARROLLO.md` for detailed phase breakdowns and `.github/copilot-instructions.md` for comprehensive coding standards.
