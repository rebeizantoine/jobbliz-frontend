import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] text-center gap-4 py-12">
      <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
        <AlertCircle className="w-5 h-5 text-red-400" />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#0A0A0B] mb-1">{title}</p>
        <p className="text-sm text-[#9CA3AF] max-w-xs leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-xs font-medium text-[#6B7280] hover:text-[#0A0A0B] transition-colors underline underline-offset-2 cursor-pointer"
        >
          Try again
        </button>
      )}
    </div>
  );
}
