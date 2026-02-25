# AuraForge Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from modern creative agencies like Vercel, Linear, and Stripe, combined with the premium feel of Apple's design language. The aesthetic prioritizes clean minimalism with strategic gradient accents and sophisticated micro-interactions.

## Core Design Elements

### Typography
- **Primary Font**: Inter or Outfit (Google Fonts) for modern, geometric clarity
- **Accent Font**: Space Grotesk for headlines and brand moments
- **Hierarchy**:
  - Hero Headlines: text-5xl to text-7xl, font-bold, tracking-tight
  - Section Headings: text-3xl to text-4xl, font-semibold
  - Subheadings: text-xl to text-2xl, font-medium
  - Body Text: text-base to text-lg, font-normal, leading-relaxed
  - Small Text: text-sm, font-medium for labels and captions

### Layout System
**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, and 32 for consistent rhythm
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8 to gap-12 for grids
- Container max-widths: max-w-7xl with px-6 to px-8 horizontal padding

### Visual Treatment
- **Gradients**: Violet-to-blue (from-violet-600 via-purple-600 to-blue-600) used strategically in hero backgrounds, accent borders, and CTAs
- **Corners**: rounded-2xl for cards, rounded-xl for buttons, rounded-3xl for larger containers
- **Shadows**: Layered soft shadows (shadow-lg combined with colored glow effects using shadow-violet-500/20)
- **Glassmorphism**: backdrop-blur-xl with bg-white/10 (dark) or bg-white/80 (light) for floating elements

## Page-Specific Layouts

### Home Page
**Hero Section** (h-screen with gradient background):
- Full-screen animated gradient background with subtle particle or mesh effects
- Centered content with large headline, tagline, and dual CTA buttons
- Include abstract 3D illustration or geometric shapes (mockup image placeholder)
- Floating card showcasing a micro-preview of work with subtle animation

**Services Highlight** (3-column grid on desktop, stack on mobile):
- Icon + Title + Short description cards with hover lift effect
- Use gradient borders on hover

**Why Choose Us** (4-column feature grid):
- Minimal icons, bold numbers/stats, supporting text
- Alternating card elevations for visual interest

### Services Page
**Header**: Large centered heading with gradient text effect
**Service Cards** (2-column grid, stack on mobile):
- Each card: Large icon, service name, detailed description, "Learn More" link
- Expandable accordions for additional service details
- Staggered reveal animations on scroll

### Portfolio/Projects Page
**Filter Bar**: Horizontal pill-style buttons (All, Web Design, Development, Branding)
**Project Grid** (Masonry-style, 2-3 columns):
- Project cards with hover overlay revealing title, category tags, and "View Details" button
- Use placeholder project screenshots (modern dashboard, e-commerce, startup landing)
- Modal view for project details with larger images and description

### About Page
**Mission Statement**: Full-width section with large centered text on subtle gradient background
**Our Values** (3-column icon cards)
**Our Process** (Horizontal timeline or step-by-step cards with connecting lines)
**Team Section** (4-column grid):
- Circular avatar placeholders with gradient borders
- Name, role, short bio underneath

### Contact Page
**Two-Column Layout**:
- Left: Contact form (name, email, service dropdown, message textarea) with gradient submit button
- Right: Contact information cards (email, phone, address) + embedded map placeholder
- Form inputs with focus states using gradient borders

## Component Library

### Navigation
- Fixed top navbar with backdrop blur
- Logo left, navigation center, theme toggle + CTA button right
- Mobile: Hamburger menu with slide-in drawer
- Smooth underline animation on hover for nav links

### Buttons
- Primary: Gradient background (violet-to-blue), white text, rounded-xl, px-8 py-4
- Secondary: Transparent with gradient border, gradient text
- Hover: Slight scale transform (scale-105), increased glow

### Cards
- Background: Light theme (bg-white with shadow), Dark theme (bg-gray-900/50 with border)
- Padding: p-8 to p-10
- Hover: Lift effect (translate-y-1 + shadow increase)

### Theme Toggle
- Pill-shaped switch with smooth transition
- Sun/moon icons that rotate on toggle
- Persistent across page navigation

### Footer
- Dark background (bg-gray-950) regardless of theme
- Three-column layout: Brand info + Quick links + Social icons
- Gradient divider line above footer
- Social icons with gradient hover effects

## Animations
**Scroll-Based**: Fade-up and stagger animations for card grids using Framer Motion
**Hero**: Subtle floating animation for illustrations, pulsing gradient backgrounds
**Interactions**: Scale on hover for buttons, lift for cards, smooth color transitions
**Page Transitions**: Fade-in effect when navigating between pages

## Images
**Hero Section**: Abstract 3D geometric shapes or gradient mesh illustration (full-width, positioned right or center)
**Portfolio Projects**: Modern website screenshots/mockups (5-6 placeholder projects)
**About Page**: Optional team member avatars (use gradient-filled circles as placeholders)
**Services**: Icon illustrations for each service category

All images use rounded corners (rounded-2xl) and subtle shadow effects to maintain visual consistency.