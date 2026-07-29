interface EmptyStateProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-[#EAECF0] flex items-center justify-center">
        {icon ?? <div className="w-3 h-3 rounded-full bg-[#C1C8D4]" />}
      </div>
      <div>
        <p className="text-sm font-semibold text-[#0A0A0B] mb-1">{title}</p>
        {description && (
          <p className="text-sm text-[#9CA3AF] max-w-xs leading-relaxed">{description}</p>
        )}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="text-xs font-semibold bg-[#B8FF3C] text-[#0A0A0B] px-4 py-2 rounded-md hover:bg-[#a6eb36] transition-colors cursor-pointer"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
