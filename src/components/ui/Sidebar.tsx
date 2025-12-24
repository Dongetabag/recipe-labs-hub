import React, { useState, useEffect } from 'react';
import {
  Home,
  Layers,
  Settings,
  Users,
  BarChart,
  FileText,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
  badge?: string | number;
  disabled?: boolean;
}

export interface SidebarProps {
  navItems?: NavItem[];
  currentPath?: string;
  onNavigate?: (item: NavItem) => void;
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  };
  quickActions?: Array<{
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
  }>;
  showQuickActions?: boolean;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  onLogout?: () => void;
  className?: string;
}

/**
 * Enterprise Sidebar Component
 *
 * Features:
 * - Collapsible on desktop
 * - Mobile hamburger menu
 * - Navigation items with icons and badges
 * - User profile section
 * - Quick actions
 * - Smooth animations
 * - Accessibility support
 * - Active state highlighting
 * - Mobile-first responsive
 */
export const Sidebar: React.FC<SidebarProps> = ({
  navItems = defaultNavItems,
  currentPath = '/',
  onNavigate,
  userProfile,
  quickActions = [],
  showQuickActions = true,
  collapsible = true,
  defaultCollapsed = false,
  onLogout,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsOpen(false); // Close mobile menu on desktop
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isMobile, isOpen]);

  const handleNavClick = (item: NavItem) => {
    if (item.disabled) return;

    if (onNavigate) {
      onNavigate(item);
    }
    if (item.onClick) {
      item.onClick();
    }

    // Close mobile menu after navigation
    if (isMobile) {
      setIsOpen(false);
    }
  };

  const toggleCollapse = () => {
    if (!isMobile) {
      setIsCollapsed(!isCollapsed);
    }
  };

  const sidebarWidth = isCollapsed && !isMobile ? 'w-20' : 'w-64';

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          md:hidden
          fixed top-4 left-4 z-[var(--z-fixed)]
          p-2 rounded-lg
          bg-[var(--color-bg-elevated)]
          border border-[var(--color-border-primary)]
          shadow-[var(--shadow-md)]
          text-[var(--color-text-primary)]
          hover:bg-[var(--color-bg-tertiary)]
          transition-all duration-200
          focus-ring
        "
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Backdrop */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-[var(--color-bg-overlay)] backdrop-blur-sm z-[var(--z-modal-backdrop)] animate-fade-in md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full
          ${sidebarWidth}
          bg-[var(--color-bg-elevated)]
          border-r border-[var(--color-border-primary)]
          transition-all duration-300 ease-in-out
          z-[var(--z-modal)]
          flex flex-col
          ${isMobile && !isOpen ? '-translate-x-full' : 'translate-x-0'}
          ${isMobile ? 'md:translate-x-0' : ''}
          ${className}
        `}
        aria-label="Main navigation"
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--color-border-primary)]">
          {(!isCollapsed || isMobile) && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Layers size={20} className="text-white" />
              </div>
              <h1 className="text-lg font-bold text-[var(--color-text-primary)]">
                Recipe Labs
              </h1>
            </div>
          )}

          {/* Collapse Toggle (Desktop Only) */}
          {collapsible && !isMobile && (
            <button
              onClick={toggleCollapse}
              className="
                p-1.5 rounded-md
                text-[var(--color-text-secondary)]
                hover:text-[var(--color-text-primary)]
                hover:bg-[var(--color-bg-tertiary)]
                transition-all duration-200
                focus-ring
              "
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = currentPath === item.href || currentPath === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item)}
                    disabled={item.disabled}
                    className={`
                      w-full flex items-center gap-3
                      px-3 py-2.5 rounded-lg
                      text-sm font-medium
                      transition-all duration-200
                      focus-ring
                      ${isActive
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
                      }
                      ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                      ${isCollapsed && !isMobile ? 'justify-center' : ''}
                    `}
                    aria-current={isActive ? 'page' : undefined}
                    title={isCollapsed && !isMobile ? item.label : undefined}
                  >
                    <span className="flex-shrink-0" aria-hidden="true">
                      {item.icon}
                    </span>
                    {(!isCollapsed || isMobile) && (
                      <>
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge && (
                          <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-[var(--color-danger)] text-white">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Quick Actions */}
        {showQuickActions && quickActions.length > 0 && (!isCollapsed || isMobile) && (
          <div className="px-4 py-3 border-t border-[var(--color-border-primary)]">
            <p className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-2">
              Quick Actions
            </p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={action.onClick}
                  className="
                    flex flex-col items-center gap-1
                    px-3 py-2 rounded-lg
                    text-xs font-medium
                    text-[var(--color-text-secondary)]
                    hover:text-[var(--color-text-primary)]
                    hover:bg-[var(--color-bg-tertiary)]
                    transition-all duration-200
                    focus-ring
                  "
                >
                  <span aria-hidden="true">{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* User Profile */}
        {userProfile && (
          <div className="border-t border-[var(--color-border-primary)] p-4">
            <div className={`flex items-center gap-3 ${isCollapsed && !isMobile ? 'justify-center' : ''}`}>
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold flex-shrink-0">
                {userProfile.avatar ? (
                  <img
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  userProfile.name.charAt(0).toUpperCase()
                )}
              </div>

              {/* User Info */}
              {(!isCollapsed || isMobile) && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                    {userProfile.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-tertiary)] truncate">
                    {userProfile.email}
                  </p>
                </div>
              )}

              {/* Logout Button */}
              {onLogout && (!isCollapsed || isMobile) && (
                <button
                  onClick={onLogout}
                  className="
                    p-2 rounded-lg
                    text-[var(--color-text-secondary)]
                    hover:text-[var(--color-danger)]
                    hover:bg-[var(--color-bg-tertiary)]
                    transition-all duration-200
                    focus-ring
                  "
                  aria-label="Logout"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

// Default navigation items
const defaultNavItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <Home size={20} />,
    href: '/',
  },
  {
    id: 'apps',
    label: 'Applications',
    icon: <Layers size={20} />,
    href: '/apps',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: <BarChart size={20} />,
    href: '/analytics',
  },
  {
    id: 'team',
    label: 'Team',
    icon: <Users size={20} />,
    href: '/team',
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: <FileText size={20} />,
    href: '/reports',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <Settings size={20} />,
    href: '/settings',
  },
];

export default Sidebar;
