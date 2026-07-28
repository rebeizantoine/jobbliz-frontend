import { useState } from 'react';
import { SocialLinkPill } from '@/components/SocialLinkPill';
import { EducationSection } from '@/components/EducationSection';
import { WorkExperienceSection } from '@/components/WorkExperienceSection';
import { mockProfile } from '@/data/mockProfile';

type TabId = 'overview' | 'experience' | 'education' | 'skills' | 'certifications';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  const tabs: { id: TabId; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' }
  ];

  return (
    <div className="max-w-4xl animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0A0A0B] tracking-tight">Profile</h1>
        <p className="text-sm text-[#6B7280] mt-1">Your career data, ready for every application.</p>
        
        <div className="mt-6 flex flex-col gap-1.5 max-w-[200px]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#6B7280]">Profile strength</span>
            <span className="text-xs font-semibold text-[#0A0A0B]">86%</span>
          </div>
          <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#B8FF3C] w-[86%]" />
          </div>
        </div>
      </div>

      {/* Section Navigation */}
      <div className="mb-6 flex">
        <div className="bg-white border border-gray-200 rounded-md p-1 flex gap-1 shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0A0A0B] text-white rounded font-medium'
                  : 'text-[#6B7280] hover:text-[#0A0A0B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Social Links Row */}
      <div className="flex gap-2 mb-10">
        {mockProfile.socialLinks.map((link) => (
          <SocialLinkPill 
            key={link.platform}
            platform={link.platform} 
            url={link.url} 
          />
        ))}
      </div>

      {/* Content Area */}
      <div className="space-y-12">
        {(activeTab === 'overview' || activeTab === 'experience') && (
          <WorkExperienceSection />
        )}
        
        {(activeTab === 'overview' || activeTab === 'education') && (
          <EducationSection />
        )}

        {(activeTab === 'skills' || activeTab === 'certifications') && (
          <div className="py-12 flex items-center justify-center border border-dashed border-gray-300 rounded-lg bg-white">
            <p className="text-sm text-[#6B7280]">No items added yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
