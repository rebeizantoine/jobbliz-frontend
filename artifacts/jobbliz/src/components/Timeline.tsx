interface TimelineItemProps {
  date: string;
  title: string;
  subtitle: string;
  gpa?: string;
  description?: string;
  isLast?: boolean;
}

export function TimelineItem({ date, title, subtitle, gpa, description, isLast }: TimelineItemProps) {
  return (
    <div className="relative flex gap-4 pb-8">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full border-2 border-[#22C55E] bg-white z-10" />
        {!isLast && (
          <div className="w-0.5 bg-[#22C55E] flex-1 mt-1" />
        )}
      </div>
      
      <div className="flex-1 pt-0">
        <p className="text-xs text-gray-500 mb-1">{date}</p>
        <h3 className="text-base font-semibold text-black">{title}</h3>
        <p className="text-sm text-gray-700 mt-0.5">
          {subtitle}
          {gpa && (
            <>
              <br />
              <span className="text-sm text-gray-600">GPA: {gpa}</span>
            </>
          )}
        </p>
        {description && (
          <p className="text-sm text-gray-600 mt-2">• {description}</p>
        )}
      </div>
    </div>
  );
}

interface TimelineProps {
  children: React.ReactNode;
}

export function Timeline({ children }: TimelineProps) {
  return (
    <div className="mt-4">
      {children}
    </div>
  );
}
