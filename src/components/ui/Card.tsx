import React from 'react';

export type CardVariant = 'default' | 'glass' | 'elevated' | 'interactive';

export interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  ariaLabel?: string;
  hoverable?: boolean;
}

/**
 * Enterprise Card Component
 *
 * Variants:
 * - default: Standard card with subtle border
 * - glass: Glassmorphism effect with backdrop blur
 * - elevated: Card with prominent shadow
 * - interactive: Card with hover effects and pointer cursor
 *
 * Features:
 * - Mobile-first responsive design
 * - Smooth 60fps animations
 * - Accessibility support
 * - Dark mode compatible
 */
export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  padding = 'md',
  onClick,
  ariaLabel,
  hoverable = false,
}) => {
  const baseStyles = 'rounded-lg transition-all duration-300 ease-in-out';

  const variantStyles: Record<CardVariant, string> = {
    default: `
      bg-[var(--color-bg-elevated)]
      border border-[var(--color-border-primary)]
      shadow-[var(--shadow-sm)]
    `,
    glass: `
      glass-card
      border border-[var(--glass-border)]
    `,
    elevated: `
      bg-[var(--color-bg-elevated)]
      border border-[var(--color-border-primary)]
      shadow-[var(--shadow-lg)]
    `,
    interactive: `
      bg-[var(--color-bg-elevated)]
      border border-[var(--color-border-primary)]
      shadow-[var(--shadow-md)]
      cursor-pointer
      hover:shadow-[var(--shadow-xl)]
      hover:border-[var(--color-border-focus)]
      hover:-translate-y-1
      active:translate-y-0
      active:shadow-[var(--shadow-md)]
    `,
  };

  const paddingStyles = {
    none: '',
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  const hoverableStyles = hoverable && variant !== 'interactive'
    ? 'hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5'
    : '';

  const clickableStyles = onClick ? 'cursor-pointer focus-ring' : '';

  const combinedClassName = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${paddingStyles[padding]}
    ${hoverableStyles}
    ${clickableStyles}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={combinedClassName}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
};

/**
 * Card Header Component
 */
export interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '' }) => {
  return (
    <div className={`mb-4 ${className}`}>
      {children}
    </div>
  );
};

/**
 * Card Title Component
 */
export interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CardTitle: React.FC<CardTitleProps> = ({
  children,
  className = '',
  size = 'md'
}) => {
  const sizeStyles = {
    sm: 'text-lg font-semibold',
    md: 'text-xl font-semibold',
    lg: 'text-2xl font-bold',
  };

  return (
    <h3 className={`${sizeStyles[size]} text-[var(--color-text-primary)] ${className}`}>
      {children}
    </h3>
  );
};

/**
 * Card Description Component
 */
export interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const CardDescription: React.FC<CardDescriptionProps> = ({
  children,
  className = ''
}) => {
  return (
    <p className={`text-sm text-[var(--color-text-secondary)] mt-1.5 ${className}`}>
      {children}
    </p>
  );
};

/**
 * Card Content Component
 */
export interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({ children, className = '' }) => {
  return (
    <div className={`${className}`}>
      {children}
    </div>
  );
};

/**
 * Card Footer Component
 */
export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({ children, className = '' }) => {
  return (
    <div className={`mt-6 pt-4 border-t border-[var(--color-border-primary)] ${className}`}>
      {children}
    </div>
  );
};

// Export all components as named exports
export default Card;
