import { Pencil } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  onEdit?: () => void;
}

export function SectionHeader({ title, onEdit }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold text-black">{title}</h2>
      {onEdit && (
        <button 
          onClick={onEdit}
          className="p-1.5 hover:bg-gray-100 rounded transition-colors"
        >
          <Pencil className="w-4 h-4 text-gray-500" />
        </button>
      )}
    </div>
  );
}
