# Component Quick Reference Guide

## Import Statements

```tsx
// UI Components
import {
  Button,
  IconButton,
  ButtonGroup,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Input,
  Textarea,
  Modal,
  ConfirmModal,
  Sidebar,
  Header,
} from '@/components/ui';

// Layout Components
import {
  DashboardLayout,
  PageContainer,
  PageHeader,
  PageSection,
  GridContainer,
} from '@/components/layout';

// Icons
import { Home, Settings, Plus } from 'lucide-react';
```

## Component Cheat Sheet

### Button

```tsx
// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button variant="success">Success</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// With Icons
<Button leftIcon={<Plus />}>Add Item</Button>
<Button rightIcon={<ChevronRight />}>Next</Button>

// States
<Button loading>Loading...</Button>
<Button disabled>Disabled</Button>

// Icon Button
<IconButton icon={<Settings />} ariaLabel="Settings" />
```

### Card

```tsx
// Variants
<Card variant="default">Default Card</Card>
<Card variant="glass">Glassmorphism</Card>
<Card variant="elevated">Elevated Shadow</Card>
<Card variant="interactive">Interactive Hover</Card>

// With Structure
<Card variant="glass">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Main content
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Padding
<Card padding="none">No padding</Card>
<Card padding="sm">Small padding</Card>
<Card padding="md">Medium padding</Card>
<Card padding="lg">Large padding</Card>

// Clickable
<Card onClick={() => {}} hoverable>
  Click me
</Card>
```

### Input

```tsx
// Basic
<Input
  label="Email"
  placeholder="Enter email"
  type="email"
  required
  fullWidth
/>

// With Icons
<Input
  label="Search"
  leftIcon={<Search />}
  placeholder="Search..."
/>

// With Error
<Input
  label="Username"
  error="Username already taken"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>

// Variants
<Input variant="default" />
<Input variant="search" />
<Input variant="chat" />

// Textarea
<Textarea
  label="Description"
  rows={4}
  resize="vertical"
  fullWidth
/>
```

### Modal

```tsx
// Basic Modal
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="md"
>
  <p>Modal content</p>
</Modal>

// With Footer
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  footer={
    <>
      <Button variant="secondary" onClick={onClose}>
        Cancel
      </Button>
      <Button variant="primary" onClick={onConfirm}>
        Confirm
      </Button>
    </>
  }
>
  <p>Are you sure?</p>
</Modal>

// Confirm Modal
<ConfirmModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={handleDelete}
  title="Delete Item"
  message="This action cannot be undone."
  confirmText="Delete"
  variant="danger"
/>

// Sizes
<Modal size="sm">Small</Modal>
<Modal size="md">Medium</Modal>
<Modal size="lg">Large</Modal>
<Modal size="xl">Extra Large</Modal>
<Modal size="full">Full Width</Modal>
```

### Layout Components

```tsx
// Dashboard Layout
<DashboardLayout
  currentPath="/dashboard"
  navItems={navItems}
  userProfile={{
    name: 'John Doe',
    email: 'john@example.com'
  }}
  notifications={notifications}
  onLogout={() => {}}
>
  {/* Your content */}
</DashboardLayout>

// Page Structure
<PageContainer maxWidth="2xl">
  <PageHeader
    title="Page Title"
    description="Page description"
    breadcrumbs={[
      { label: 'Home', href: '/' },
      { label: 'Current Page' }
    ]}
    actions={<Button>Action</Button>}
  />

  <PageSection
    title="Section Title"
    description="Section description"
    actions={<Button variant="ghost">View All</Button>}
  >
    {/* Section content */}
  </PageSection>
</PageContainer>

// Grid Container
<GridContainer columns={3} gap="md">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</GridContainer>
```

## Common Patterns

### Stats Grid

```tsx
<GridContainer columns={4} gap="md">
  <Card variant="glass" hoverable>
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Total Users
          </p>
          <p className="text-3xl font-bold text-[var(--color-text-primary)]">
            1,234
          </p>
        </div>
        <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] bg-opacity-10 flex items-center justify-center">
          <Users className="text-[var(--color-primary)]" size={24} />
        </div>
      </div>
      <p className="text-xs text-[var(--color-success)] mt-2">
        +12% from last month
      </p>
    </CardContent>
  </Card>
  {/* Repeat for other stats */}
</GridContainer>
```

### Form Layout

```tsx
<Card variant="elevated">
  <CardHeader>
    <CardTitle>Create Project</CardTitle>
    <CardDescription>
      Fill in the details below
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="space-y-4">
      <Input
        label="Project Name"
        placeholder="My Project"
        required
        fullWidth
      />
      <Input
        label="Repository URL"
        placeholder="https://github.com/..."
        fullWidth
      />
      <Textarea
        label="Description"
        rows={4}
        fullWidth
      />
    </div>
  </CardContent>
  <CardFooter>
    <div className="flex gap-2 w-full justify-end">
      <Button variant="secondary">Cancel</Button>
      <Button variant="primary">Create</Button>
    </div>
  </CardFooter>
</Card>
```

### Action Cards

```tsx
<GridContainer columns={3}>
  <Card variant="elevated" hoverable>
    <CardHeader>
      <CardTitle size="md">Project Name</CardTitle>
      <CardDescription>
        Short description of the project
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-text-secondary)]">
            Status
          </span>
          <span className="px-2 py-1 rounded-full bg-[var(--color-success)] bg-opacity-10 text-[var(--color-success)] text-xs">
            Active
          </span>
        </div>
      </div>
    </CardContent>
    <CardFooter>
      <div className="flex gap-2 w-full">
        <Button variant="secondary" size="sm" fullWidth>
          View
        </Button>
        <Button variant="primary" size="sm" fullWidth>
          Edit
        </Button>
      </div>
    </CardFooter>
  </Card>
</GridContainer>
```

### Empty State

```tsx
<Card variant="glass">
  <CardContent className="py-12 text-center">
    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center">
      <Inbox className="text-[var(--color-text-tertiary)]" size={32} />
    </div>
    <CardTitle size="md">No items yet</CardTitle>
    <CardDescription>
      Get started by creating your first item
    </CardDescription>
    <Button
      variant="primary"
      className="mt-4"
      leftIcon={<Plus />}
    >
      Create Item
    </Button>
  </CardContent>
</Card>
```

### Loading State

```tsx
<Card variant="glass">
  <CardContent className="py-8">
    <div className="flex flex-col items-center gap-3">
      <div className="animate-spin">
        <Loader className="text-[var(--color-primary)]" size={32} />
      </div>
      <p className="text-[var(--color-text-secondary)]">
        Loading...
      </p>
    </div>
  </CardContent>
</Card>
```

### Skeleton Loading

```tsx
<Card variant="glass">
  <CardContent>
    <div className="space-y-3">
      <div className="skeleton h-6 w-2/3"></div>
      <div className="skeleton h-4 w-full"></div>
      <div className="skeleton h-4 w-5/6"></div>
    </div>
  </CardContent>
</Card>
```

## CSS Custom Properties

```css
/* Colors */
var(--color-primary)
var(--color-primary-hover)
var(--color-success)
var(--color-danger)
var(--color-warning)
var(--color-info)

/* Backgrounds */
var(--color-bg-primary)
var(--color-bg-secondary)
var(--color-bg-tertiary)
var(--color-bg-elevated)

/* Text */
var(--color-text-primary)
var(--color-text-secondary)
var(--color-text-tertiary)

/* Borders */
var(--color-border-primary)
var(--color-border-secondary)

/* Shadows */
var(--shadow-sm)
var(--shadow-md)
var(--shadow-lg)
var(--shadow-xl)
var(--shadow-2xl)

/* Spacing */
var(--spacing-sm)
var(--spacing-md)
var(--spacing-lg)
var(--spacing-xl)

/* Border Radius */
var(--radius-sm)
var(--radius-md)
var(--radius-lg)
var(--radius-xl)

/* Animation */
var(--duration-fast)     /* 150ms */
var(--duration-normal)   /* 250ms */
var(--duration-slow)     /* 350ms */
var(--ease-in-out)
var(--ease-spring)
```

## Animation Classes

```tsx
// Fade In
<div className="animate-fade-in">Content</div>

// Slide Animations
<div className="animate-slide-up">Content</div>
<div className="animate-slide-down">Content</div>
<div className="animate-slide-left">Content</div>
<div className="animate-slide-right">Content</div>

// Scale In
<div className="animate-scale-in">Content</div>

// Shimmer (Loading)
<div className="animate-shimmer">Content</div>

// Pulse
<div className="animate-pulse">Content</div>

// Spin (Loading)
<div className="animate-spin">Content</div>
```

## Utility Classes

```tsx
// Glass Effect
<div className="glass-card">Glassmorphism</div>
<div className="glass-card-elevated">Elevated Glass</div>
<div className="glass-header">Frosted Header</div>

// Gradients
<div className="gradient-primary">Primary Gradient</div>
<div className="gradient-success">Success Gradient</div>
<div className="gradient-danger">Danger Gradient</div>
<div className="gradient-mesh">Mesh Gradient</div>

// Text Utilities
<div className="truncate">Long text...</div>
<div className="line-clamp-2">Two lines max...</div>
<div className="line-clamp-3">Three lines max...</div>

// Screen Reader Only
<span className="sr-only">Hidden from view</span>

// Skeleton Loading
<div className="skeleton h-8 w-full"></div>

// Focus Ring
<button className="focus-ring">Focusable</button>

// Container
<div className="container">Max-width container</div>
<div className="container-fluid">Full-width container</div>

// Responsive Display
<div className="mobile-only">Mobile only</div>
<div className="desktop-only">Desktop only</div>
```

## Theme Toggle

```tsx
// Check current theme
const currentTheme = document.documentElement.getAttribute('data-theme');

// Set theme
document.documentElement.setAttribute('data-theme', 'dark');
document.documentElement.setAttribute('data-theme', 'light');

// Toggle theme
const toggleTheme = () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
};

// Initialize theme on load
useEffect(() => {
  const saved = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', saved);
}, []);
```

## Responsive Breakpoints

```tsx
// Tailwind breakpoints
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1536px

// Example usage
<div className="
  p-4           /* padding on mobile */
  md:p-6        /* padding on tablet+ */
  lg:p-8        /* padding on desktop+ */
">
  Content
</div>
```

## Status Badges

```tsx
// Success
<span className="px-2 py-1 rounded-full bg-[var(--color-success)] bg-opacity-10 text-[var(--color-success)] text-xs font-medium">
  Active
</span>

// Warning
<span className="px-2 py-1 rounded-full bg-[var(--color-warning)] bg-opacity-10 text-[var(--color-warning)] text-xs font-medium">
  Pending
</span>

// Danger
<span className="px-2 py-1 rounded-full bg-[var(--color-danger)] bg-opacity-10 text-[var(--color-danger)] text-xs font-medium">
  Error
</span>

// Info
<span className="px-2 py-1 rounded-full bg-[var(--color-info)] bg-opacity-10 text-[var(--color-info)] text-xs font-medium">
  Info
</span>
```

---

For complete documentation, see `UI_COMPONENTS_README.md`
