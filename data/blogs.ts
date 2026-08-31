export interface Blog {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: string;
}

export const BLOGS: Blog[] = [
  {
    slug: 'prisma-orm-guide',
    title: 'Complete Guide to Prisma ORM: Modern Database Toolkit for Node.js',
    description: 'Comprehensive documentation covering Prisma ORM setup, schema design, queries, migrations, and best practices for modern web applications.',
    date: 'September 29, 2025',
    content: `# Complete Guide to Prisma ORM

Prisma is a next-generation ORM that makes database access easy with auto-generated and type-safe queries. This guide covers everything you need to know to get started with Prisma in your Node.js applications.

## Installation

\`\`\`bash
npm install prisma @prisma/client
npx prisma init
\`\`\`

## Schema Design

Define your data model in the \`schema.prisma\` file:

\`\`\`prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  posts     Post[]
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
}
\`\`\`

## Migrations

Create and apply migrations:

\`\`\`bash
npx prisma migrate dev --name init
\`\`\`

## Queries

Prisma Client provides type-safe database queries:

\`\`\`typescript
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Create
const user = await prisma.user.create({
  data: {
    email: 'user@example.com',
    name: 'John Doe',
  },
})

// Read
const users = await prisma.user.findMany()

// Update
const updatedUser = await prisma.user.update({
  where: { id: 1 },
  data: { name: 'Jane Doe' },
})

// Delete
await prisma.user.delete({
  where: { id: 1 },
})
\`\`\`

## Best Practices

- Use environment variables for database credentials
- Keep your schema in sync with your database
- Use transactions for complex operations
- Leverage Prisma's built-in validation
- Use the generated types for type safety`,
  },
  {
    slug: 'advanced-react-hooks',
    title: 'Advanced React Hooks: Mastering Modern State Management',
    description: 'Deep dive into React hooks including custom hooks, performance optimization, and advanced patterns for building scalable React applications.',
    date: 'September 29, 2025',
    content: `# Advanced React Hooks

React hooks have revolutionized how we write React components. This guide covers advanced patterns and best practices for using hooks effectively.

## Custom Hooks

Create reusable logic with custom hooks:

\`\`\`typescript
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}
\`\`\`

## Performance Optimization

Use \`useMemo\` and \`useCallback\` for performance:

\`\`\`typescript
const memoizedValue = useMemo(() => {
  return expensiveCalculation(a, b)
}, [a, b])

const memoizedCallback = useCallback(() => {
  doSomething(a, b)
}, [a, b])
\`\`\`

## Advanced Patterns

### useReducer for Complex State

\`\`\`typescript
const [state, dispatch] = useReducer(reducer, initialState)

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    default:
      return state
  }
}
\`\`\`

### Context + Hooks for Global State

\`\`\`typescript
const AppContext = createContext()

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
\`\`\`

## Best Practices

- Always include dependencies in useEffect, useMemo, and useCallback
- Keep hooks simple and focused
- Extract complex logic into custom hooks
- Use TypeScript for type safety
- Test your hooks with React Testing Library`,
  },
];

export function getBlog(slug: string) {
  return BLOGS.find((b) => b.slug === slug) ?? null;
}
