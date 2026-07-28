import { Pencil } from 'lucide-react';
import { mockProfile } from '@/data/mockProfile';

export function EducationSection() {
  return (
    <section>
      <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-2.5 mb-1">
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280]">
          Education
        </h2>
        <button className="text-[#9CA3AF] hover:text-[#0A0A0B] transition-colors p-1 cursor-pointer" data-testid="button-edit-education">
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex flex-col">
        {mockProfile.education.map((edu, index) => {
          const isLast = index === mockProfile.education.length - 1;

          return (
            <div
              key={edu.id}
              className={`group grid grid-cols-[150px_1fr] gap-x-8 py-5 -mx-3 px-3 rounded-md transition-colors hover:bg-white ${
                !isLast ? 'border-b border-[#E4E7EC]/60' : ''
              }`}
            >
              {/* Date column */}
              <div className="pt-0.5">
                <span className="text-xs text-[#9CA3AF] font-medium tabular-nums whitespace-nowrap">
                  {edu.startDate} — {edu.endDate}
                </span>
              </div>

              {/* Content */}
              <div>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <h3 className="text-[15px] font-semibold text-[#0A0A0B] tracking-tight">{edu.institution}</h3>
                  <span className="text-[13px] font-medium text-[#6B7280]">{edu.degree} in {edu.field}</span>
                </div>
                {edu.gpa && (
                  <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded-sm bg-white border border-[#E4E7EC] text-xs font-medium text-[#6B7280]">
                    GPA: {edu.gpa}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
