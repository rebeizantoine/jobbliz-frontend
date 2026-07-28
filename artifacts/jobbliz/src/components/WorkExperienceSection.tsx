import { Pencil } from 'lucide-react';
import { mockProfile } from '@/data/mockProfile';

export function WorkExperienceSection() {
  return (
    <section>
      <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-2.5 mb-1">
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280]">
          Experience
        </h2>
        <button className="text-[#9CA3AF] hover:text-[#0A0A0B] transition-colors p-1 cursor-pointer" data-testid="button-edit-experience">
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex flex-col">
        {mockProfile.workExperience.map((work, index) => {
          const isLast = index === mockProfile.workExperience.length - 1;

          return (
            <div
              key={work.id}
              className={`group grid grid-cols-[150px_1fr] gap-x-8 py-5 -mx-3 px-3 rounded-md transition-colors hover:bg-white ${
                !isLast ? 'border-b border-[#E4E7EC]/60' : ''
              }`}
            >
              {/* Date column */}
              <div className="pt-0.5">
                <span className="text-xs text-[#9CA3AF] font-medium tabular-nums whitespace-nowrap">
                  {work.startDate} — {work.endDate}
                </span>
              </div>

              {/* Content */}
              <div>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <h3 className="text-[15px] font-semibold text-[#0A0A0B] tracking-tight">{work.company}</h3>
                  <span className="text-[13px] font-medium text-[#6B7280]">{work.title}</span>
                </div>
                {work.description && (
                  <ul className="mt-2 space-y-1">
                    <li className="text-[13px] text-[#6B7280] leading-relaxed relative pl-3.5 before:content-['•'] before:absolute before:left-0 before:text-[#D1D5DB]">
                      {work.description}
                    </li>
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
