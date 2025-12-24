# Enterprise UI Components - Recipe Labs Hub

A comprehensive, enterprise-grade UI component library built with React, TypeScript, and Tailwind CSS. Designed for $100k+ dashboard applications with professional aesthetics, smooth 60fps animations, and mobile-first responsive design.

## Table of Contents

- [Features](#features)
- [Design Principles](#design-principles)
- [Getting Started](#getting-started)
- [Component Library](#component-library)
  - [Layout Components](#layout-components)
  - [UI Components](#ui-components)
- [Theming](#theming)
- [Accessibility](#accessibility)
- [Examples](#examples)

## Features

- **Enterprise Design System**: Professional color palette, glassmorphism effects, and consistent styling
- **Mobile-First Responsive**: Optimized for all screen sizes (320px → 768px → 1024px → 1440px)
- **Dark Mode Default**: Beautiful dark theme with light mode toggle
- **Smooth Animations**: 60fps micro-interactions and transitions
- **Accessibility**: WCAG 2.1 AA compliant with ARIA labels and keyboard navigation
- **TypeScript**: Full type safety and IntelliSense support
- **Tailwind CSS**: Utility-first CSS with custom design tokens

## Design Principles

1. **Professional First**: Enterprise-grade aesthetics suitable for high-value applications
2. **Performance**: Smooth 60fps animations using CSS transforms and GPU acceleration
3. **Accessibility**: Keyboard navigation, screen reader support, and focus management
4. **Consistency**: Unified design language across all components
5. **Flexibility**: Highly customizable with variants and props

## Getting Started

### Installation

The components are already included in the project. Simply import what you need:

```tsx
import { Button, Card, Input } from '@/components/ui';
import { DashboardLayout, PageHeader } from '@/components/layout';
```

### Basic Usage

```tsx
import { Button } from '@/components/ui';

function App() {
  return (
    <Button variant="primary" onClick={() => console.log('Clicked!')}>
      Click Me
    </Button>
  );
}
```

## Component Library

### Layout Components

#### DashboardLayout

Main layout wrapper with sidebar, header, and content area.

```tsx
import { DashboardLayout } from '@/components/layout';

<DashboardLayout
  currentPath="/dashboard"
  onNavigate={(item) => console.log(item)}
  navItems={navItems}
  userProfile={{
    name: 'John Doe',
    email: 'john@example.com'
  }}
  notifications={notifications}
  onLogout={() => console.log('Logout')}
>
  {/* Your content here */}
</DashboardLayout>
```

**Props:**
- `currentPath`: Current route path (string)
- `onNavigate`: Navigation callback function
- `navItems`: Array of navigation items
- `userProfile`: User profile object
- `notifications`: Array of notification objects
- `onLogout`: Logout callback function
- `sidebarCollapsible`: Allow sidebar collapse (boolean)
- `showSearch`: Show search bar (boolean)
- `showNotifications`: Show notifications (boolean)
- `showThemeToggle`: Show theme toggle (boolean)

#### PageHeader

Standardized page header with title, description, and actions.

```tsx
import { PageHeader } from '@/components/layout';

<PageHeader
  title="Dashboard"
  description="Welcome to your dashboard"
  breadcrumbs={[
    { label: 'Home', href: '/' },
    { label: 'Dashboard' }
  ]}
  actions={
    <Button variant="primary">New Project</Button>
  }
/>
```

#### PageSection

Organizes page content into sections.

```tsx
import { PageSection } from '@/components/layout';

<PageSection
  title="Recent Projects"
  description="Your latest applications"
  actions={<Button variant="ghost">View All</Button>}
>
  {/* Section content */}
</PageSection>
```

#### GridContainer

Responsive grid layout for cards and content.

```tsx
import { GridContainer } from '@/components/layout';

<GridContainer columns={3} gap="md">
  <Card>Content 1</Card>
  <Card>Content 2</Card>
  <Card>Content 3</Card>
</GridContainer>
```

**Props:**
- `columns`: Number of columns (1 | 2 | 3 | 4 | 6)
- `gap`: Gap size ('sm' | 'md' | 'lg')

### UI Components

#### Button

Enterprise button with multiple variants and states.

```tsx
import { Button } from '@/components/ui';

// Primary Button
<Button variant="primary" onClick={() => {}}>
  Submit
</Button>

// With Icons
<Button
  variant="secondary"
  leftIcon={<Plus size={18} />}
  rightIcon={<ChevronRight size={18} />}
>
  Create New
</Button>

// Loading State
<Button variant="primary" loading>
  Processing...
</Button>

// Icon Button
import { IconButton } from '@/components/ui';

<IconButton
  icon={<Settings size={20} />}
  ariaLabel="Settings"
  variant="ghost"
/>
```

**Variants:**
- `primary`: Main call-to-action (blue)
- `secondary`: Secondary actions (gray)
- `ghost`: Minimal styling (transparent)
- `danger`: Destructive actions (red)
- `success`: Positive confirmations (green)

**Sizes:**
- `sm`: Small (compact)
- `md`: Medium (default)
- `lg`: Large (prominent)

#### Card

Versatile card component with multiple variants.

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from '@/components/ui';

<Card variant="glass" hoverable>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    Main content goes here
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**Variants:**
- `default`: Standard card with border
- `glass`: Glassmorphism effect with backdrop blur
- `elevated`: Card with prominent shadow
- `interactive`: Hover effects and pointer cursor

**Padding:**
- `none`: No padding
- `sm`: Small padding
- `md`: Medium padding (default)
- `lg`: Large padding

#### Input

Form input with validation and icons.

```tsx
import { Input } from '@/components/ui';

<Input
  label="Email Address"
  placeholder="Enter your email"
  type="email"
  required
  fullWidth
  error="Invalid email address"
  leftIcon={<Mail size={18} />}
/>
```

**Variants:**
- `default`: Standard input
- `search`: Search-styled input
- `chat`: Rounded chat input

**Features:**
- Label and helper text
- Error states with messages
- Left/right icon support
- Required field indicator
- Full width option

#### Textarea

Multi-line text input.

```tsx
import { Textarea } from '@/components/ui';

<Textarea
  label="Description"
  placeholder="Enter description"
  rows={4}
  resize="vertical"
  fullWidth
/>
```

#### Modal

Modal dialog with animations.

```tsx
import { Modal } from '@/components/ui';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="md"
  footer={
    <>
      <Button variant="secondary" onClick={onClose}>Cancel</Button>
      <Button variant="primary" onClick={onConfirm}>Confirm</Button>
    </>
  }
>
  Modal content goes here
</Modal>
```

**Sizes:**
- `sm`: Small (max-width: 28rem)
- `md`: Medium (max-width: 32rem)
- `lg`: Large (max-width: 42rem)
- `xl`: Extra Large (max-width: 56rem)
- `full`: Full width with margin

**Features:**
- Backdrop blur effect
- ESC key to close
- Click outside to close (optional)
- Focus trap
- Scroll lock
- Smooth animations

#### ConfirmModal

Pre-configured confirmation dialog.

```tsx
import { ConfirmModal } from '@/components/ui';

<ConfirmModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={() => handleDelete()}
  title="Confirm Delete"
  message="Are you sure you want to delete this item?"
  confirmText="Delete"
  cancelText="Cancel"
  variant="danger"
/>
```

#### Sidebar

Collapsible sidebar with navigation.

```tsx
import { Sidebar } from '@/components/ui';

<Sidebar
  navItems={[
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Home size={20} />,
      href: '/'
    },
    {
      id: 'apps',
      label: 'Apps',
      icon: <Layers size={20} />,
      badge: 5
    }
  ]}
  currentPath="/"
  onNavigate={(item) => console.log(item)}
  userProfile={{
    name: 'John Doe',
    email: 'john@example.com'
  }}
  quickActions={[
    {
      id: 'deploy',
      label: 'Deploy',
      icon: <Upload size={18} />,
      onClick: () => {}
    }
  ]}
  collapsible
  onLogout={() => {}}
/>
```

**Features:**
- Mobile hamburger menu
- Desktop collapse/expand
- Navigation items with icons and badges
- User profile section
- Quick actions
- Active state highlighting

#### Header

Enterprise header with search and notifications.

```tsx
import { Header } from '@/components/ui';

<Header
  onSearch={(query) => console.log(query)}
  notifications={[
    {
      id: '1',
      title: 'New notification',
      message: 'You have a new message',
      time: '5 min ago',
      read: false
    }
  ]}
  onNotificationClick={(notif) => console.log(notif)}
  userProfile={{
    name: 'John Doe',
    email: 'john@example.com'
  }}
  onLogout={() => {}}
  showSearch
  showNotifications
  showThemeToggle
  theme="dark"
  onThemeToggle={() => {}}
/>
```

**Features:**
- Search bar with icon
- Notifications dropdown with badge
- User avatar dropdown menu
- Theme toggle (dark/light)
- Glassmorphism effect
- Mobile responsive

## Theming

### CSS Custom Properties

The design system uses CSS custom properties for theming:

```css
:root {
  /* Primary Colors */
  --color-primary: #0066ff;
  --color-primary-hover: #0052cc;

  /* Background Colors */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f9fafb;
  --color-bg-elevated: #ffffff;

  /* Text Colors */
  --color-text-primary: #111827;
  --color-text-secondary: #6b7280;

  /* Border Colors */
  --color-border-primary: #e5e7eb;

  /* Shadows */
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);

  /* Animation */
  --duration-normal: 250ms;
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Dark Mode

Dark mode is enabled by default. Toggle between themes using:

```tsx
// Automatic theme detection
const theme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', theme);

// Manual toggle
const toggleTheme = () => {
  const newTheme = theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
};
```

## Accessibility

### Keyboard Navigation

All interactive components support keyboard navigation:

- **Tab**: Move focus between elements
- **Enter/Space**: Activate buttons and links
- **Escape**: Close modals and dropdowns
- **Arrow Keys**: Navigate within menus and lists

### ARIA Labels

Components include proper ARIA attributes:

```tsx
<Button aria-label="Close dialog" aria-busy={loading}>
  Submit
</Button>

<Modal
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
>
  ...
</Modal>
```

### Focus Management

- Focus visible states for keyboard users
- Focus trap in modals
- Skip to main content link
- Proper focus restoration

## Examples

### Complete Dashboard

See `/src/examples/DashboardExample.tsx` for a full implementation showing:

- DashboardLayout with sidebar and header
- Stats cards with glassmorphism
- Project cards with actions
- Modal forms
- Notification system
- Theme toggle
- Search functionality

### Quick Example

```tsx
import React from 'react';
import { DashboardLayout, PageHeader, GridContainer } from '@/components/layout';
import { Card, Button } from '@/components/ui';
import { Plus } from 'lucide-react';

export const MyDashboard = () => {
  return (
    <DashboardLayout
      userProfile={{ name: 'Jane Doe', email: 'jane@example.com' }}
    >
      <PageHeader
        title="My Dashboard"
        description="Manage your applications"
        actions={<Button variant="primary" leftIcon={<Plus />}>New App</Button>}
      />

      <GridContainer columns={3}>
        <Card variant="glass">
          <h3>App 1</h3>
          <p>Description</p>
        </Card>
        <Card variant="glass">
          <h3>App 2</h3>
          <p>Description</p>
        </Card>
        <Card variant="glass">
          <h3>App 3</h3>
          <p>Description</p>
        </Card>
      </GridContainer>
    </DashboardLayout>
  );
};
```

## Files Created

### Styles
- `/src/styles/enterprise.css` - Complete design system with CSS custom properties, animations, and utilities

### Components
- `/src/components/ui/Card.tsx` - Card components with variants
- `/src/components/ui/Button.tsx` - Button components with variants
- `/src/components/ui/Input.tsx` - Input and Textarea components
- `/src/components/ui/Modal.tsx` - Modal and ConfirmModal components
- `/src/components/ui/Sidebar.tsx` - Sidebar navigation component
- `/src/components/ui/Header.tsx` - Header with search and notifications
- `/src/components/ui/index.ts` - Barrel export file

### Layout
- `/src/components/layout/DashboardLayout.tsx` - Main layout with helper components
- `/src/components/layout/index.ts` - Barrel export file

### Examples
- `/src/examples/DashboardExample.tsx` - Complete dashboard implementation

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile Safari: iOS 12+
- Chrome Android: Latest

## Performance

- **60fps animations**: Using CSS transforms and GPU acceleration
- **Lazy loading**: Components can be code-split
- **Optimized re-renders**: React.memo and proper key usage
- **Minimal bundle size**: Tree-shakeable exports

## Best Practices

1. **Use semantic HTML**: Buttons for actions, links for navigation
2. **Provide alt text**: For images and icons
3. **Test keyboard navigation**: Ensure all features work without a mouse
4. **Use proper headings**: Maintain heading hierarchy (h1 → h2 → h3)
5. **Color contrast**: Ensure text meets WCAG AA standards
6. **Mobile testing**: Test on real devices, not just browser DevTools

---

Built with by Agent 2: UI/UX Design Specialist for Recipe Labs Hub.
