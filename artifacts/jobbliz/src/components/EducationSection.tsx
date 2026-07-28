import { SectionHeader } from './SectionHeader';
import { Timeline, TimelineItem } from './Timeline';
import { mockProfile } from '@/data/mockProfile';

export function EducationSection() {
  const formatDateRange = (start: string, end: string) => {
    return `${start} →→ ${end}`;
  };

  return (
    <section className="mb-10">
      <SectionHeader title="Education" onEdit={() => {}} />
      <Timeline>
        {mockProfile.education.map((edu, index) => (
          <TimelineItem
            key={edu.id}
            date={formatDateRange(edu.startDate, edu.endDate)}
            title={edu.institution}
            subtitle={`${edu.degree}, ${edu.field}`}
            gpa={edu.gpa}
            isLast={index === mockProfile.education.length - 1}
          />
        ))}
      </Timeline>
    </section>
  );
}
