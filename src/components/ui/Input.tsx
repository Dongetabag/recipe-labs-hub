import React, { forwardRef } from 'react';

export type InputVariant = 'default' | 'search' | 'chat';
export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
  inputSize?: InputSize;
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  containerClassName?: string;
}

/**
 * Enterprise Input Component
 *
 * Variants:
 * - default: Standard input field
 * - search: Input with search styling
 * - chat: Input for chat/messaging interfaces
 *
 * Features:
 * - Label and helper text support
 * - Error state styling
 * - Icon support (left/right)
 * - Multiple sizes
 * - Full width option
 * - Accessibility compliant (ARIA labels, error announcements)
 * - Dark mode compatible
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'default',
      inputSize = 'md',
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      containerClassName = '',
      className = '',
      id,
      disabled = false,
      required = false,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText ? `${inputId}-helper` : undefined;

    const baseStyles = `
      w-full
      bg-[var(--color-bg-elevated)]
      text-[var(--color-text-primary)]
      border
      rounded-lg
      transition-all duration-200 ease-in-out
      placeholder:text-[var(--color-text-tertiary)]
      focus:outline-none
      focus:ring-2
      focus:ring-[var(--color-primary)]
      focus:border-[var(--color-primary)]
      disabled:opacity-50
      disabled:cursor-not-allowed
      disabled:bg-[var(--color-bg-secondary)]
    `;

    const variantStyles: Record<InputVariant, string> = {
      default: `
        border-[var(--color-border-primary)]
        hover:border-[var(--color-border-secondary)]
      `,
      search: `
        border-[var(--color-border-primary)]
        hover:border-[var(--color-border-secondary)]
        bg-[var(--color-bg-secondary)]
        pl-10
      `,
      chat: `
        border-[var(--color-border-primary)]
        hover:border-[var(--color-border-secondary)]
        rounded-full
      `,
    };

    const sizeStyles: Record<InputSize, string> = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2.5 text-base',
      lg: 'px-5 py-3 text-lg',
    };

    const errorStyles = error
      ? 'border-[var(--color-danger)] focus:ring-[var(--color-danger)] focus:border-[var(--color-danger)]'
      : '';

    const iconPaddingLeft = leftIcon ? 'pl-10' : '';
    const iconPaddingRight = rightIcon ? 'pr-10' : '';

    const combinedClassName = `
      ${baseStyles}
      ${variantStyles[variant]}
      ${sizeStyles[inputSize]}
      ${errorStyles}
      ${iconPaddingLeft}
      ${iconPaddingRight}
      ${className}
    `.trim().replace(/\s+/g, ' ');

    return (
      <div className={`${fullWidth ? 'w-full' : ''} ${containerClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--color-text-primary)] mb-1.5"
          >
            {label}
            {required && <span className="text-[var(--color-danger)] ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)] pointer-events-none">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={combinedClassName}
            disabled={disabled}
            required={required}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={[errorId, helperId].filter(Boolean).join(' ') || undefined}
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)] pointer-events-none">
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p
            id={errorId}
            className="mt-1.5 text-sm text-[var(--color-danger)] animate-slide-down"
            role="alert"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={helperId}
            className="mt-1.5 text-sm text-[var(--color-text-secondary)]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * Textarea Component
 */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  containerClassName?: string;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      fullWidth = false,
      containerClassName = '',
      className = '',
      id,
      disabled = false,
      required = false,
      resize = 'vertical',
      ...props
    },
    ref
  ) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = error ? `${textareaId}-error` : undefined;
    const helperId = helperText ? `${textareaId}-helper` : undefined;

    const resizeStyles = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    };

    const baseStyles = `
      w-full
      bg-[var(--color-bg-elevated)]
      text-[var(--color-text-primary)]
      border
      border-[var(--color-border-primary)]
      rounded-lg
      px-4 py-2.5
      transition-all duration-200 ease-in-out
      placeholder:text-[var(--color-text-tertiary)]
      hover:border-[var(--color-border-secondary)]
      focus:outline-none
      focus:ring-2
      focus:ring-[var(--color-primary)]
      focus:border-[var(--color-primary)]
      disabled:opacity-50
      disabled:cursor-not-allowed
      disabled:bg-[var(--color-bg-secondary)]
      ${resizeStyles[resize]}
    `;

    const errorStyles = error
      ? 'border-[var(--color-danger)] focus:ring-[var(--color-danger)] focus:border-[var(--color-danger)]'
      : '';

    const combinedClassName = `
      ${baseStyles}
      ${errorStyles}
      ${className}
    `.trim().replace(/\s+/g, ' ');

    return (
      <div className={`${fullWidth ? 'w-full' : ''} ${containerClassName}`}>
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-[var(--color-text-primary)] mb-1.5"
          >
            {label}
            {required && <span className="text-[var(--color-danger)] ml-1">*</span>}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          className={combinedClassName}
          disabled={disabled}
          required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={[errorId, helperId].filter(Boolean).join(' ') || undefined}
          {...props}
        />

        {error && (
          <p
            id={errorId}
            className="mt-1.5 text-sm text-[var(--color-danger)] animate-slide-down"
            role="alert"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={helperId}
            className="mt-1.5 text-sm text-[var(--color-text-secondary)]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Input;
