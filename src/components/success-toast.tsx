import React from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';

type SuccessToastProps = {
  title: string;
  message: string;
  onDismiss: () => void;
};

export function SuccessToast({ title, message, onDismiss }: SuccessToastProps) {
  React.useEffect(() => {
    const timeoutId = window.setTimeout(onDismiss, 4000);
    return () => window.clearTimeout(timeoutId);
  }, [onDismiss]);

  return (
    <motion.div
      className="absolute right-5 top-5 z-20 flex w-[min(360px,calc(100%-40px))] items-start gap-3 rounded-xl border border-emerald-200 bg-white p-4 text-slate-800 shadow-xl shadow-slate-900/10"
      initial={{ opacity: 0, y: -10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      role="status"
      aria-live="polite"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
        <Check className="size-5" strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span className="min-w-0 grow pt-0.5">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="mt-1 block text-xs leading-relaxed text-slate-600">
          {message}
        </span>
      </span>
      <Button
        variant="ghost"
        buttonSize="icon"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      >
        <X className="size-4" aria-hidden="true" />
      </Button>
    </motion.div>
  );
}
