import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Settings,
  User,
  LogOut,
  Moon,
  Sun,
  ChevronDown,
} from 'lucide-react';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type?: 'info' | 'success' | 'warning' | 'error';
}

export interface HeaderProps {
  onSearch?: (query: string) => void;
  notifications?: Notification[];
  onNotificationClick?: (notification: Notification) => void;
  onMarkAllRead?: () => void;
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogout?: () => void;
  showSearch?: boolean;
  showNotifications?: boolean;
  showThemeToggle?: boolean;
  theme?: 'light' | 'dark';
  onThemeToggle?: () => void;
  className?: string;
}

/**
 * Enterprise Header Component
 *
 * Features:
 * - Search bar with auto-suggest
 * - Notifications dropdown with badge
 * - User avatar dropdown menu
 * - Theme toggle (dark/light)
 * - Mobile responsive
 * - Glassmorphism effect
 * - Smooth animations
 * - Accessibility support
 */
export const Header: React.FC<HeaderProps> = ({
  onSearch,
  notifications = [],
  onNotificationClick,
  onMarkAllRead,
  userProfile,
  onProfileClick,
  onSettingsClick,
  onLogout,
  showSearch = true,
  showNotifications = true,
  showThemeToggle = true,
  theme = 'dark',
  onThemeToggle,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const notificationRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotificationDropdown(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdowns on ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotificationDropdown(false);
        setShowUserDropdown(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header
      className={`
        glass-header
        sticky top-0 z-[var(--z-sticky)]
        h-16
        ${className}
      `}
    >
      <div className="container-fluid h-full flex items-center justify-between gap-4">
        {/* Left Section - Search */}
        {showSearch && (
          <div className="flex-1 max-w-2xl hidden md:block">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)]"
                  size={20}
                />
                <input
                  type="search"
                  placeholder="Search applications, recipes, or features..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="
                    w-full
                    pl-10 pr-4 py-2
                    bg-[var(--color-bg-secondary)]
                    border border-[var(--color-border-primary)]
                    rounded-lg
                    text-sm
                    text-[var(--color-text-primary)]
                    placeholder:text-[var(--color-text-tertiary)]
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[var(--color-primary)]
                    focus:border-[var(--color-primary)]
                    transition-all duration-200
                  "
                  aria-label="Search"
                />
              </div>
            </form>
          </div>
        )}

        {/* Mobile Search Icon */}
        {showSearch && (
          <button
            className="
              md:hidden
              p-2 rounded-lg
              text-[var(--color-text-secondary)]
              hover:text-[var(--color-text-primary)]
              hover:bg-[var(--color-bg-tertiary)]
              transition-all duration-200
              focus-ring
            "
            aria-label="Search"
          >
            <Search size={20} />
          </button>
        )}

        {/* Right Section - Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          {showThemeToggle && (
            <button
              onClick={onThemeToggle}
              className="
                p-2 rounded-lg
                text-[var(--color-text-secondary)]
                hover:text-[var(--color-text-primary)]
                hover:bg-[var(--color-bg-tertiary)]
                transition-all duration-200
                focus-ring
              "
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}

          {/* Notifications */}
          {showNotifications && (
            <div ref={notificationRef} className="relative">
              <button
                onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                className="
                  relative
                  p-2 rounded-lg
                  text-[var(--color-text-secondary)]
                  hover:text-[var(--color-text-primary)]
                  hover:bg-[var(--color-bg-tertiary)]
                  transition-all duration-200
                  focus-ring
                "
                aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
                aria-expanded={showNotificationDropdown}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-danger)] rounded-full animate-pulse" />
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotificationDropdown && (
                <div
                  className="
                    absolute right-0 mt-2
                    w-80 max-w-[calc(100vw-2rem)]
                    bg-[var(--color-bg-elevated)]
                    border border-[var(--color-border-primary)]
                    rounded-lg
                    shadow-[var(--shadow-xl)]
                    animate-scale-in
                    overflow-hidden
                  "
                  role="menu"
                >
                  {/* Header */}
                  <div className="px-4 py-3 border-b border-[var(--color-border-primary)] flex items-center justify-between">
                    <h3 className="font-semibold text-[var(--color-text-primary)]">
                      Notifications
                    </h3>
                    {unreadCount > 0 && onMarkAllRead && (
                      <button
                        onClick={onMarkAllRead}
                        className="text-xs text-[var(--color-primary)] hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  {/* Notification List */}
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <button
                          key={notification.id}
                          onClick={() => {
                            onNotificationClick?.(notification);
                            setShowNotificationDropdown(false);
                          }}
                          className={`
                            w-full text-left px-4 py-3
                            border-b border-[var(--color-border-primary)]
                            hover:bg-[var(--color-bg-tertiary)]
                            transition-colors duration-150
                            ${!notification.read ? 'bg-[var(--color-bg-secondary)]' : ''}
                          `}
                          role="menuitem"
                        >
                          <div className="flex items-start gap-3">
                            {!notification.read && (
                              <span className="w-2 h-2 mt-2 rounded-full bg-[var(--color-primary)] flex-shrink-0" />
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                                {notification.title}
                              </p>
                              <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2 mt-0.5">
                                {notification.message}
                              </p>
                              <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-8 text-center text-[var(--color-text-secondary)]">
                        <Bell size={32} className="mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No notifications</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* User Profile Dropdown */}
          {userProfile && (
            <div ref={userDropdownRef} className="relative">
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="
                  flex items-center gap-2
                  px-2 py-1.5 rounded-lg
                  hover:bg-[var(--color-bg-tertiary)]
                  transition-all duration-200
                  focus-ring
                "
                aria-label="User menu"
                aria-expanded={showUserDropdown}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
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
                <span className="hidden lg:block text-sm font-medium text-[var(--color-text-primary)]">
                  {userProfile.name}
                </span>
                <ChevronDown
                  size={16}
                  className={`hidden lg:block text-[var(--color-text-tertiary)] transition-transform duration-200 ${
                    showUserDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* User Dropdown Menu */}
              {showUserDropdown && (
                <div
                  className="
                    absolute right-0 mt-2
                    w-56
                    bg-[var(--color-bg-elevated)]
                    border border-[var(--color-border-primary)]
                    rounded-lg
                    shadow-[var(--shadow-xl)]
                    animate-scale-in
                    overflow-hidden
                  "
                  role="menu"
                >
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-[var(--color-border-primary)]">
                    <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                      {userProfile.name}
                    </p>
                    <p className="text-xs text-[var(--color-text-tertiary)] truncate">
                      {userProfile.email}
                    </p>
                  </div>

                  {/* Menu Items */}
                  <div className="py-1">
                    {onProfileClick && (
                      <button
                        onClick={() => {
                          onProfileClick();
                          setShowUserDropdown(false);
                        }}
                        className="
                          w-full flex items-center gap-3 px-4 py-2
                          text-sm text-[var(--color-text-secondary)]
                          hover:text-[var(--color-text-primary)]
                          hover:bg-[var(--color-bg-tertiary)]
                          transition-colors duration-150
                        "
                        role="menuitem"
                      >
                        <User size={18} />
                        <span>Profile</span>
                      </button>
                    )}

                    {onSettingsClick && (
                      <button
                        onClick={() => {
                          onSettingsClick();
                          setShowUserDropdown(false);
                        }}
                        className="
                          w-full flex items-center gap-3 px-4 py-2
                          text-sm text-[var(--color-text-secondary)]
                          hover:text-[var(--color-text-primary)]
                          hover:bg-[var(--color-bg-tertiary)]
                          transition-colors duration-150
                        "
                        role="menuitem"
                      >
                        <Settings size={18} />
                        <span>Settings</span>
                      </button>
                    )}
                  </div>

                  {/* Logout */}
                  {onLogout && (
                    <div className="border-t border-[var(--color-border-primary)] py-1">
                      <button
                        onClick={() => {
                          onLogout();
                          setShowUserDropdown(false);
                        }}
                        className="
                          w-full flex items-center gap-3 px-4 py-2
                          text-sm text-[var(--color-danger)]
                          hover:bg-[var(--color-danger-light)]
                          transition-colors duration-150
                        "
                        role="menuitem"
                      >
                        <LogOut size={18} />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
