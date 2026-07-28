import { Pencil } from 'lucide-react';
import { mockProfile } from '@/data/mockProfile';

export function WorkExperienceSection() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xs uppercase tracking-widest font-semibold text-[#6B7280]">
          Experience
        </h2>
        <button className="text-gray-400 hover:text-gray-700 transition-colors p-1 cursor-pointer" data-testid="button-edit-experience">
          <Pencil className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex flex-col">
        {mockProfile.workExperience.map((work, index) => {
          const isLast = index === mockProfile.workExperience.length - 1;
          
          return (
            <div key={work.id} className="group relative flex gap-6 pb-8 last:pb-0 hover:bg-gray-50/50 -mx-4 px-4 rounded-md transition-colors pt-2">
              {/* Connector line & node */}
              <div className="relative flex flex-col items-center mt-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C] border-2 border-white box-content z-10" />
                {!isLast && (
                  <div className="absolute top-2 w-px h-full bg-[#E4E7EC] -z-0" />
                )}
              </div>
              
              {/* Content */}
              <div className="flex-1 pb-2">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <h3 className="text-sm font-bold text-[#0A0A0B]">{work.company}</h3>
                  <span className="text-xs text-[#9CA3AF] font-medium whitespace-nowrap">
                    {work.startDate} — {work.endDate}
                  </span>
                </div>
                <div className="text-sm font-medium text-[#6B7280] mt-0.5">
                  {work.title}
                </div>
                {work.description && (
                  <ul className="mt-2.5 space-y-1">
                    <li className="text-xs text-[#6B7280] leading-relaxed relative pl-3 before:content-['•'] before:absolute before:left-0 before:text-gray-300">
                      {work.description}
                    </li>
                  </ul>
                )}
              </div>
              
              {/* Subtle divider except last */}
              {!isLast && (
                <div className="absolute bottom-0 left-12 right-4 h-px bg-[#E4E7EC]/50" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
