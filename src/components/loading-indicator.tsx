import { LoaderCircle } from 'lucide-react';

type LoadingIndicatorProps = {
  caption: string;
  className?: string;
};

export function LoadingIndicator({
  caption,
  className = '',
}: LoadingIndicatorProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-live="polite"
    >
      <LoaderCircle className="size-8 animate-spin" aria-hidden="true" />
      <span className="text-sm">{caption}</span>
    </div>
  );
}
