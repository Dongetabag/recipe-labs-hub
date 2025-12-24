import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
}

/**
 * Enterprise Button Component
 *
 * Variants:
 * - primary: Main call-to-action button
 * - secondary: Secondary actions
 * - ghost: Minimal styling, transparent background
 * - danger: Destructive actions
 * - success: Positive confirmations
 *
 * Features:
 * - Loading states with spinner
 * - Icon support (left/right)
 * - Multiple sizes
 * - Full width option
 * - Smooth animations
 * - Accessibility compliant
 * - Keyboard navigation support
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  type = 'button',
  ...props
}) => {
  const baseStyles = `
    inline-flex items-center justify-center
    font-medium rounded-lg
    transition-all duration-200 ease-in-out
    focus-ring
    disabled:opacity-50 disabled:cursor-not-allowed
    active:scale-[0.98]
  `;

  const variantStyles: Record<ButtonVariant, string> = {
    primary: `
      bg-[var(--color-primary)]
      hover:bg-[var(--color-primary-hover)]
      text-white
      shadow-[var(--shadow-sm)]
      hover:shadow-[var(--shadow-md)]
      border border-transparent
    `,
    secondary: `
      bg-[var(--color-bg-tertiary)]
      hover:bg-[var(--color-border-secondary)]
      text-[var(--color-text-primary)]
      border border-[var(--color-border-primary)]
      shadow-[var(--shadow-sm)]
    `,
    ghost: `
      bg-transparent
      hover:bg-[var(--color-bg-tertiary)]
      text-[var(--color-text-primary)]
      border border-transparent
    `,
    danger: `
      bg-[var(--color-danger)]
      hover:bg-[var(--color-danger-hover)]
      text-white
      shadow-[var(--shadow-sm)]
      hover:shadow-[var(--shadow-md)]
      border border-transparent
    `,
    success: `
      bg-[var(--color-success)]
      hover:bg-[var(--color-success-hover)]
      text-white
      shadow-[var(--shadow-sm)]
      hover:shadow-[var(--shadow-md)]
      border border-transparent
    `,
  };

  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2 text-base gap-2',
    lg: 'px-6 py-3 text-lg gap-2.5',
  };

  const widthStyles = fullWidth ? 'w-full' : '';

  const combinedClassName = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${widthStyles}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <button
      type={type}
      className={combinedClassName}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {!loading && leftIcon && <span aria-hidden="true">{leftIcon}</span>}
      <span>{children}</span>
      {!loading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
    </button>
  );
};

/**
 * Icon Button Component
 * Square button for icon-only actions
 */
export interface IconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon'> {
  icon: React.ReactNode;
  ariaLabel: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  ariaLabel,
  size = 'md',
  variant = 'ghost',
  className = '',
  ...props
}) => {
  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={`${sizeStyles[size]} p-0 ${className}`}
      aria-label={ariaLabel}
      {...props}
    >
      {icon}
    </Button>
  );
};

/**
 * Button Group Component
 * Groups multiple buttons together
 */
export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  className = '',
  orientation = 'horizontal',
}) => {
  const orientationStyles = orientation === 'horizontal'
    ? 'flex-row'
    : 'flex-col';

  return (
    <div
      className={`inline-flex ${orientationStyles} gap-2 ${className}`}
      role="group"
    >
      {children}
    </div>
  );
};

export default Button;
