# Overview

This is a comprehensive business management system built for "Loires Informática" - a point-of-sale and inventory management application. The system provides a complete solution for managing products, clients, suppliers, sales, invoices, and inventory with a modern React frontend and Express.js backend. It features a dashboard with real-time metrics, CRUD operations for business entities, stock management, fiscal document handling, and reporting capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with conventional HTTP methods
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error handling middleware
- **Development**: Hot reload with Vite integration in development mode

## Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless driver
- **Schema**: Shared schema definitions between frontend and backend
- **Migrations**: Drizzle Kit for database schema management
- **Connection**: Environment-based database URL configuration

## Data Models
- **Users**: Authentication and role-based access
- **Clients**: Customer information and contact details
- **Suppliers**: Vendor management with contact information
- **Products**: Inventory items with pricing, stock levels, and categories
- **Sales**: Transaction records with line items
- **Invoices**: Fiscal document management with status tracking
- **Stock Movements**: Inventory tracking for stock in/out operations

## Authentication & Security
- Session-based authentication (infrastructure in place)
- Role-based access control with user roles
- Request validation using Zod schemas
- Environment variable protection for sensitive data

## UI/UX Design
- **Design System**: Consistent component library with shadcn/ui
- **Theme**: Light/dark mode support with CSS custom properties
- **Responsive**: Mobile-first responsive design
- **Navigation**: Sidebar navigation with collapsible submenus
- **Accessibility**: Radix UI primitives ensure accessibility compliance

## Development Workflow
- **Hot Reload**: Vite integration for instant development feedback
- **Type Safety**: End-to-end TypeScript for compile-time error catching
- **Code Organization**: Monorepo structure with shared schemas
- **Path Aliases**: Configured import aliases for clean imports

# External Dependencies

## Core Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form
- **UI Components**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Validation**: Zod for schema validation, Hookform resolvers
- **Utilities**: date-fns for date manipulation, clsx for conditional classes

## Core Backend Dependencies
- **Server Framework**: Express.js with TypeScript support
- **Database**: Drizzle ORM, @neondatabase/serverless for Neon PostgreSQL
- **Session Management**: connect-pg-simple for PostgreSQL session store
- **Development**: tsx for TypeScript execution, esbuild for production builds

## Development Tools
- **Build Tools**: Vite with React plugin, PostCSS for CSS processing
- **TypeScript**: Configured for strict type checking across the application
- **Replit Integration**: Vite plugins for Replit-specific features (cartographer, dev banner, runtime error overlay)

## Database Infrastructure
- **Neon PostgreSQL**: Serverless PostgreSQL database hosting
- **Connection Pooling**: Built-in connection management through Neon driver
- **Schema Management**: Drizzle Kit for migrations and schema updates