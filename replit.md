# Wishlist Tracking Web Application

## Overview

This is a full-stack wishlist tracking web application built with React, Express, and PostgreSQL. The application allows users to create, manage, and track items they wish to purchase. Users can add items with details like name, description, price, URL, category, and priority level, then mark them as purchased when acquired. The app features a clean, modern interface inspired by productivity tools like Linear and Notion, emphasizing clarity and efficient information organization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (single-page application)
- **TanStack Query (React Query)** for server state management, caching, and data fetching

**UI Component System**
- **Shadcn/ui** component library built on Radix UI primitives for accessible, customizable components
- **Tailwind CSS** for utility-first styling with custom design system
- Custom CSS variables for theming (light mode configured, dark mode support available)
- Design system inspired by Linear/Notion: clean, minimalist, generous whitespace
- Typography hierarchy using Inter/Work Sans fonts with JetBrains Mono for monospaced content
- Responsive grid layout: 3-column desktop, 2-column tablet, 1-column mobile

**State Management Strategy**
- Server state managed by TanStack Query with automatic caching and invalidation
- Local UI state managed with React hooks (useState, useMemo)
- Form state handled locally in components
- No global state management library (Redux/Zustand) - server-first approach

**Key Frontend Patterns**
- Component composition with custom hooks for reusable logic
- Optimistic updates for improved perceived performance
- Toast notifications for user feedback on mutations
- Client-side filtering and searching without server round-trips

### Backend Architecture

**Server Framework**
- **Express.js** as the HTTP server framework
- RESTful API design pattern for CRUD operations on wishlist items
- TypeScript for type safety across the entire stack
- Separate development and production entry points (hot reload in dev, static serving in prod)

**API Structure**
- `/api/wishlist-items` - GET all items, POST new item
- `/api/wishlist-items/:id` - GET single item, PATCH update item, DELETE item
- JSON request/response bodies with Zod schema validation
- Consistent error handling with appropriate HTTP status codes (400 for validation, 404 for not found, 500 for server errors)

**Database Layer**
- **Drizzle ORM** for type-safe database queries and schema management
- **Neon Serverless PostgreSQL** as the database provider (configured for WebSocket connections)
- Connection pooling via `@neondatabase/serverless` Pool
- Schema-first approach with TypeScript types inferred from Drizzle schema

**Database Schema Design**
```typescript
users {
  id: UUID (primary key, auto-generated)
  username: text (unique, not null)
  password: text (not null)
}

wishlistItems {
  id: UUID (primary key, auto-generated)
  name: text (not null)
  description: text (nullable)
  price: decimal(10,2) (nullable)
  url: text (nullable)
  category: text (nullable)
  isPurchased: boolean (default false)
  isPriority: boolean (default false)
  imageUrl: text (nullable)
}
```

**Data Access Pattern**
- Storage interface (`IStorage`) abstracts database operations
- `DatabaseStorage` class implements the interface with Drizzle queries
- Repository pattern allows easy swapping of storage implementations
- All database operations are async and return typed results

**Validation Strategy**
- **Zod** schemas for runtime validation of API inputs
- Schemas auto-generated from Drizzle tables using `drizzle-zod`
- Validation errors return structured 400 responses with error details
- Type inference ensures client and server share the same types via shared schema file

### External Dependencies

**Database**
- **Neon Serverless PostgreSQL** - Cloud-native Postgres with serverless scaling
- WebSocket connection support for low-latency queries
- Requires `DATABASE_URL` environment variable

**UI Component Library**
- **Radix UI** - Headless, accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **Shadcn/ui** - Pre-styled Radix components with Tailwind CSS
- **Lucide React** - Icon library for consistent iconography

**Development Tools**
- **Replit plugins** for development experience (error modal, cartographer, dev banner)
- **Drizzle Kit** for database migrations and schema management
- **TSX** for running TypeScript files directly in development

**Build & Deployment**
- **esbuild** for bundling server code in production
- **Vite** for bundling client code with code splitting and optimization
- Static file serving from `dist/public` in production mode

**Styling & Theming**
- **Tailwind CSS** with custom configuration
- **PostCSS** with Autoprefixer for vendor prefixing
- **class-variance-authority** for component variant management
- **clsx** and **tailwind-merge** for conditional class composition

**Form Handling**
- **React Hook Form** - Form state management with validation
- **@hookform/resolvers** - Integration with Zod schemas for form validation

**Notable Architectural Decisions**
1. **Shared Schema Location**: Schema definitions live in `/shared/schema.ts` and are imported by both client and server, ensuring type consistency across the stack
2. **No Authentication Middleware**: User table exists but authentication is not implemented - items are globally accessible
3. **Optimistic UI Updates**: Mutations invalidate queries to trigger automatic refetching, keeping UI in sync
4. **File-based Routing Alternative**: Uses Wouter instead of file-based routing for simplicity in this small application
5. **Monorepo Structure**: Client and server code in same repository with shared types, simplified by TypeScript path aliases