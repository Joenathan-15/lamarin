import type { InputHTMLAttributes } from 'react';

type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

const textInputBaseClassName =
  'h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500';

export function TextInput({ className = '', ...inputProps }: TextInputProps) {
  return (
    <input
      className={`${textInputBaseClassName} ${className}`}
      {...inputProps}
    />
  );
}
