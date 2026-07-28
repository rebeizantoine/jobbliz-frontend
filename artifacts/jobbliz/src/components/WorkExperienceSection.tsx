import { SectionHeader } from './SectionHeader';
import { Timeline, TimelineItem } from './Timeline';
import { mockProfile } from '@/data/mockProfile';

export function WorkExperienceSection() {
  const formatDateRange = (start: string, end: string) => {
    return `${start} →→ ${end}`;
  };

  return (
    <section className="mb-10">
      <SectionHeader title="Work Experience" onEdit={() => {}} />
      <Timeline>
        {mockProfile.workExperience.map((work, index) => (
          <TimelineItem
            key={work.id}
            date={formatDateRange(work.startDate, work.endDate)}
            title={work.company}
            subtitle={work.title}
            description={work.description}
            isLast={index === mockProfile.workExperience.length - 1}
          />
        ))}
      </Timeline>
    </section>
  );
}
