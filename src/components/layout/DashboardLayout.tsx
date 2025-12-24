import React, { useState, useEffect } from 'react';
import { Sidebar, NavItem } from '../ui/Sidebar';
import { Header, Notification } from '../ui/Header';

export interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPath?: string;
  onNavigate?: (item: NavItem) => void;
  navItems?: NavItem[];
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  };
  notifications?: Notification[];
  onNotificationClick?: (notification: Notification) => void;
  onMarkAllRead?: () => void;
  onSearch?: (query: string) => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogout?: () => void;
  quickActions?: Array<{
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
  }>;
  sidebarCollapsible?: boolean;
  sidebarDefaultCollapsed?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
  showThemeToggle?: boolean;
  className?: string;
}

/**
 * Enterprise Dashboard Layout Component
 *
 * Features:
 * - Responsive sidebar (collapsible on desktop, drawer on mobile)
 * - Sticky header with search, notifications, and user menu
 * - Theme toggle (dark/light mode)
 * - Mobile-first responsive design
 * - Smooth page transitions
 * - Accessibility support
 * - Automatic theme persistence
 *
 * Layout Structure:
 * - Header: Fixed at top with glassmorphism effect
 * - Sidebar: Fixed on left, collapsible/responsive
 * - Main: Scrollable content area
 */
export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  currentPath = '/',
  onNavigate,
  navItems,
  userProfile,
  notifications = [],
  onNotificationClick,
  onMarkAllRead,
  onSearch,
  onProfileClick,
  onSettingsClick,
  onLogout,
  quickActions,
  sidebarCollapsible = true,
  sidebarDefaultCollapsed = false,
  showSearch = true,
  showNotifications = true,
  showThemeToggle = true,
  className = '',
}) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(sidebarDefaultCollapsed);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.setAttribute('data-theme', storedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const systemTheme = prefersDark ? 'dark' : 'light';
      setTheme(systemTheme);
      document.documentElement.setAttribute('data-theme', systemTheme);
    }
  }, []);

  // Handle theme toggle
  const handleThemeToggle = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // Calculate sidebar width for main content padding
  const sidebarWidth = sidebarCollapsed ? 'md:pl-20' : 'md:pl-64';

  return (
    <div className={`min-h-screen bg-[var(--color-bg-primary)] ${className}`}>
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>

      {/* Sidebar */}
      <Sidebar
        navItems={navItems}
        currentPath={currentPath}
        onNavigate={onNavigate}
        userProfile={userProfile}
        quickActions={quickActions}
        collapsible={sidebarCollapsible}
        defaultCollapsed={sidebarDefaultCollapsed}
        onLogout={onLogout}
      />

      {/* Main Content Area */}
      <div className={`transition-all duration-300 ${sidebarWidth}`}>
        {/* Header */}
        <Header
          onSearch={onSearch}
          notifications={notifications}
          onNotificationClick={onNotificationClick}
          onMarkAllRead={onMarkAllRead}
          userProfile={userProfile}
          onProfileClick={onProfileClick}
          onSettingsClick={onSettingsClick}
          onLogout={onLogout}
          showSearch={showSearch}
          showNotifications={showNotifications}
          showThemeToggle={showThemeToggle}
          theme={theme}
          onThemeToggle={handleThemeToggle}
        />

        {/* Main Content */}
        <main
          id="main-content"
          className="min-h-[calc(100vh-4rem)] p-4 md:p-6 lg:p-8"
          role="main"
        >
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

/**
 * Page Container Component
 * Standardized container for page content
 */
export interface PageContainerProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  maxWidth = '2xl',
  className = '',
}) => {
  const maxWidthStyles = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-5xl',
    xl: 'max-w-6xl',
    '2xl': 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div className={`w-full ${maxWidthStyles[maxWidth]} mx-auto ${className}`}>
      {children}
    </div>
  );
};

/**
 * Page Header Component
 * Standardized header for pages with title, description, and actions
 */
export interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  breadcrumbs?: Array<{
    label: string;
    href?: string;
    onClick?: () => void;
  }>;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  actions,
  breadcrumbs,
  className = '',
}) => {
  return (
    <div className={`mb-6 md:mb-8 ${className}`}>
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="mb-3" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm">
            {breadcrumbs.map((crumb, index) => (
              <li key={index} className="flex items-center gap-2">
                {index > 0 && (
                  <span className="text-[var(--color-text-tertiary)]">/</span>
                )}
                {crumb.href || crumb.onClick ? (
                  <button
                    onClick={crumb.onClick}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className="text-[var(--color-text-primary)] font-medium">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Title and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-2">
            {title}
          </h1>
          {description && (
            <p className="text-base text-[var(--color-text-secondary)] max-w-3xl">
              {description}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-2 flex-shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Page Section Component
 * Standardized section for organizing page content
 */
export interface PageSectionProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

export const PageSection: React.FC<PageSectionProps> = ({
  children,
  title,
  description,
  actions,
  className = '',
}) => {
  return (
    <section className={`mb-8 ${className}`}>
      {(title || description || actions) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            {title && (
              <h2 className="text-xl md:text-2xl font-semibold text-[var(--color-text-primary)] mb-1">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm text-[var(--color-text-secondary)]">
                {description}
              </p>
            )}
          </div>
          {actions && (
            <div className="flex items-center gap-2 flex-shrink-0">
              {actions}
            </div>
          )}
        </div>
      )}
      {children}
    </section>
  );
};

/**
 * Grid Container Component
 * Responsive grid layout for cards and content
 */
export interface GridContainerProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4 | 6;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const GridContainer: React.FC<GridContainerProps> = ({
  children,
  columns = 3,
  gap = 'md',
  className = '',
}) => {
  const columnStyles = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  };

  const gapStyles = {
    sm: 'gap-3',
    md: 'gap-4 md:gap-6',
    lg: 'gap-6 md:gap-8',
  };

  return (
    <div className={`grid ${columnStyles[columns]} ${gapStyles[gap]} ${className}`}>
      {children}
    </div>
  );
};

export default DashboardLayout;
