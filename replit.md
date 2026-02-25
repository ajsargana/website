# AuraForge - Digital Agency Website

## Overview

AuraForge is a modern, premium web design and development agency website built to showcase creative services and convert visitors into clients. The platform features a multi-page marketing site with a contact form, portfolio gallery, and service listings. It emphasizes a clean, futuristic aesthetic with gradient accents, smooth animations, and both light/dark theme support. The project is built as a full-stack application with a React frontend and Express backend, designed for easy deployment and scalability.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server. The application follows a component-based architecture with client-side routing.

**Routing**: Wouter is used for lightweight client-side routing, managing navigation between Home, Services, Portfolio, About, and Contact pages.

**UI Component System**: shadcn/ui components built on Radix UI primitives, configured with the "new-york" style variant. Components use Tailwind CSS for styling with a custom theme supporting both light and dark modes.

**State Management**: React Query (@tanstack/react-query) handles server state and API interactions. Local UI state is managed through React hooks and context providers (ThemeProvider for theme switching).

**Animation Library**: Framer Motion provides smooth transitions and animations throughout the site, particularly on hero sections, cards, and page transitions.

**Design System**: Custom Tailwind configuration extends the base theme with:
- HSL-based color system with CSS variables for theme switching
- Custom spacing units (4, 6, 8, 12, 16, 20, 24, 32)
- Gradient utilities (violet-to-blue color schemes)
- Glassmorphism effects and layered shadows
- Typography using Inter and Space Grotesk fonts

**Form Handling**: React Hook Form with Zod schema validation ensures type-safe form submission and client-side validation before API requests.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript support via tsx for development and esbuild for production builds.

**API Design**: RESTful API with a single contact form endpoint (`POST /api/contact`). The server validates incoming requests using Zod schemas shared between client and server.

**Middleware Stack**:
- JSON body parsing with raw body preservation for webhook support
- Request logging with duration tracking for API routes
- CORS and security headers (implicitly handled)

**Build Process**: 
- Development: tsx for hot-reloading TypeScript server code
- Production: esbuild bundles server code, Vite bundles client code
- Single output directory (dist/) with public assets and server bundle

**Development Tools**: Vite middleware integration for HMR, Replit-specific plugins for enhanced development experience (error overlays, dev banner, cartographer).

### Data Storage

**Current Implementation**: In-memory storage using the `MemStorage` class. Contact form submissions are stored in an array and logged to console—no persistence between server restarts.

**Database Preparation**: Drizzle ORM is configured for PostgreSQL via `@neondatabase/serverless` driver, indicating planned migration to persistent storage. Schema definitions exist in `shared/schema.ts` for the contact form structure.

**Storage Interface**: The `IStorage` interface abstracts storage operations, allowing easy swapping from in-memory to database-backed storage without changing business logic.

### Authentication & Authorization

Not currently implemented. The application is a public marketing site with no user accounts or protected routes. Future expansion might include an admin panel to view contact submissions.

## External Dependencies

### Core Framework Dependencies

- **React Ecosystem**: react, react-dom, @tanstack/react-query for data fetching
- **Routing**: wouter (lightweight alternative to React Router)
- **Backend**: express, Node.js standard libraries

### UI & Styling

- **Component Library**: @radix-ui/* primitives (accordion, dialog, dropdown, select, tabs, toast, etc.)
- **Styling**: tailwindcss, postcss, autoprefixer
- **Utilities**: class-variance-authority, clsx, tailwind-merge for conditional className management
- **Icons**: lucide-react, react-icons (specifically SI icons for social media)
- **Animations**: framer-motion for transitions and micro-interactions
- **Carousel**: embla-carousel-react for portfolio galleries

### Form & Validation

- **Form Management**: react-hook-form
- **Schema Validation**: zod, @hookform/resolvers, zod-validation-error, drizzle-zod
- **Date Utilities**: date-fns for potential form date handling

### Database & ORM

- **ORM**: drizzle-orm with drizzle-kit for migrations
- **Database Driver**: @neondatabase/serverless (PostgreSQL via Neon)
- **Session Store**: connect-pg-simple (prepared for future session management)

### Build Tools

- **Bundler**: vite with @vitejs/plugin-react
- **TypeScript**: tsx for development, esbuild for production builds
- **Replit Integrations**: @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner

### Development Utilities

- **Module Resolution**: Path aliases configured for @/, @shared/, @assets/
- **Type Safety**: TypeScript with strict mode enabled
- **Source Maps**: @jridgewell/trace-mapping for better debugging

### Third-Party Services

No external API services are currently integrated. Future integrations might include:
- Email service (EmailJS, Formspree, or SendGrid) for contact form notifications
- Analytics (Google Analytics, Plausible)
- CMS for portfolio/blog content management