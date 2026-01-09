# Interview Technical Challenge - Boilerplate

This is a professional-grade boilerplate application for your Senior Software Engineer frontend coding interview. The project includes all the necessary tools and libraries you'll need to implement your coding challenge.

## 📋 Project Overview

This application is built with:

- **React 19** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool with HMR (Hot Module Replacement)
- **Fluent UI React** - Microsoft's enterprise-grade component library
- **TanStack Query** - Powerful server state management and caching
- **ESLint** - Code quality and consistency

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm (comes with Node.js)

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173/`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx       # Main layout wrapper with header/footer
│   └── Layout.css       # Layout styles
├── pages/              # Page components
│   ├── HomePage.tsx    # Home page with example data fetching
│   └── HomePage.css    # Home page styles
├── services/           # API and external service calls
│   └── api.ts         # API service with fetch utilities
├── hooks/             # Custom React hooks
│   └── useFetch.ts    # Custom hook for data fetching with TanStack Query
├── types/             # TypeScript type definitions
│   └── index.ts       # Central type definitions
├── App.tsx            # Main App component with providers
├── App.css            # App styles
├── main.tsx           # Entry point
├── index.css          # Global styles
└── vite.config.ts     # Vite configuration
```

## 💡 Key Libraries and Their Usage

### Fluent UI React
The component library for building professional UI. Available components include:
- `Stack` - Flexible layout container (similar to flexbox)
- `Text` - Text and heading component with variants
- `PrimaryButton` - Primary action button
- `MessageBar` - Alert/notification component
- `TextField` - Form input field
- `Dropdown` - Select dropdown
- `DetailsList` - Data table component
- And many more...

**Example:**
```typescript
import { Stack, Text, PrimaryButton } from '@fluentui/react'

<Stack tokens={{ childrenGap: 12 }}>
  <Text variant="large">Hello</Text>
  <PrimaryButton text="Click me" onClick={handleClick} />
</Stack>
```

**Resources:**
- [Fluent UI React Documentation](https://react.fluentui.dev/)
- [Fluent UI Component Gallery](https://react.fluentui.dev/)

### TanStack Query
Server state management with caching, synchronization, and more:

```typescript
import { useQuery } from '@tanstack/react-query'

const { data, isLoading, error, refetch } = useQuery({
  queryKey: ['items'], // Unique key for caching
  queryFn: () => api.get('/items'),
  staleTime: 1000 * 60 * 5, // Cache for 5 minutes
})
```

**Resources:**
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [React Query Essentials](https://tanstack.com/query/latest/docs/react/overview)

### TypeScript
All code uses strict TypeScript for type safety. Key configuration:
- `tsconfig.json` - TypeScript configuration
- `tsconfig.app.json` - App-specific settings
- Type definitions in `src/types/`

## 🔧 Development Workflow

### Adding New Components

1. Create component file in `src/components/`
2. Use Fluent UI components for consistency
3. Keep components focused and reusable
4. Create corresponding `.css` file for styling

Example:
```typescript
import { Stack, Text } from '@fluentui/react'

interface MyComponentProps {
  title: string
}

export const MyComponent: React.FC<MyComponentProps> = ({ title }) => {
  return (
    <Stack>
      <Text variant="large">{title}</Text>
    </Stack>
  )
}
```

### Adding New Pages

1. Create page component in `src/pages/`
2. Import in `App.tsx`
3. Add routing if needed

### Data Fetching

Use the custom `useFetch` hook or Tanstack Query directly:

```typescript
import { useFetch } from './hooks/useFetch'

interface Item {
  id: number
  name: string
}

const { data: items, isLoading } = useFetch<Item[]>('/items')
```

### API Calls

Use the `apiService` for all HTTP requests:

```typescript
import { apiService } from './services/api'

const data = await apiService.get('/endpoint')
const result = await apiService.post('/endpoint', { name: 'test' })
const updated = await apiService.put('/endpoint/1', { name: 'updated' })
await apiService.delete('/endpoint/1')
```

## 🎯 Interview Instructions

1. **Review the boilerplate** - Understand the project structure and existing code
2. **Implement the feature** - Follow the interviewer's requirements
3. **Use provided tools** - Leverage Fluent UI components and TanStack Query
4. **Write clean code** - Follow TypeScript best practices
5. **Test your implementation** - Ensure features work as expected

## 📦 Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint checks

## 🌐 Environment Variables

Create a `.env` file in the root directory for environment-specific settings:

```env
VITE_API_URL=http://localhost:3000/api
```

Environment variables must be prefixed with `VITE_` to be accessible in the client.

## 📚 Common Patterns

### Form Handling with TextField
```typescript
import { TextField, PrimaryButton } from '@fluentui/react'
import { useState } from 'react'

const [value, setValue] = useState('')

<TextField 
  value={value} 
  onChange={(_, newValue) => setValue(newValue)} 
  label="Enter text"
/>
<PrimaryButton text="Submit" onClick={() => console.log(value)} />
```

### Data Table with DetailsList
```typescript
import { DetailsList, DetailsListLayoutMode, SelectionMode } from '@fluentui/react'

const columns = [
  { key: 'name', name: 'Name', fieldName: 'name', minWidth: 100 }
]

<DetailsList
  items={items}
  columns={columns}
  selectionMode={SelectionMode.single}
  layoutMode={DetailsListLayoutMode.fixedColumns}
/>
```

### Loading States
```typescript
import { MessageBar, MessageBarType, Spinner } from '@fluentui/react'

{isLoading && <Spinner label="Loading..." />}
{error && <MessageBar messageBarType={MessageBarType.error}>{error.message}</MessageBar>}
{data && <div>{/* render data */}</div>}
```

## 💬 Questions?

Refer to the documentation links provided above or check the existing code examples in the boilerplate for patterns and best practices.

Good luck with your interview!
