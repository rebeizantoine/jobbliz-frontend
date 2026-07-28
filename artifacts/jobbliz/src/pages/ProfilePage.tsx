import { ProfileHeader } from '@/components/ProfileHeader';
import { SocialLinkPill } from '@/components/SocialLinkPill';
import { EducationSection } from '@/components/EducationSection';
import { WorkExperienceSection } from '@/components/WorkExperienceSection';
import { mockProfile } from '@/data/mockProfile';

export default function ProfilePage() {
  return (
    <div className="max-w-4xl">
      <ProfileHeader />

      <div className="flex gap-3 mb-10">
        {mockProfile.socialLinks.map((link) => (
          <SocialLinkPill 
            key={link.platform}
            platform={link.platform} 
            url={link.url} 
          />
        ))}
      </div>

      <EducationSection />
      
      <div className="border-t border-gray-200 mb-10" />
      
      <WorkExperienceSection />
    </div>
  );
}
