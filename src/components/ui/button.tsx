import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'small' | 'medium' | 'icon';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  buttonSize?: ButtonSize;
};

const buttonVariantClassNames: Record<ButtonVariant, string> = {
  primary: 'bg-slate-800 text-white hover:bg-slate-700',
  secondary:
    'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
  ghost:
    'border-0 bg-transparent text-slate-400 hover:bg-slate-100 hover:text-slate-700',
};

const buttonSizeClassNames: Record<ButtonSize, string> = {
  small: 'px-3 py-2 text-sm',
  medium: 'px-5 py-2.5 text-sm',
  icon: 'size-7 p-0',
};

export function Button({
  variant = 'primary',
  buttonSize = 'medium',
  className = '',
  type = 'button',
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-wait disabled:opacity-60 ${buttonVariantClassNames[variant]} ${buttonSizeClassNames[buttonSize]} ${className}`}
      type={type}
      {...buttonProps}
    />
  );
}
