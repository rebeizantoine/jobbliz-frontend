import { useState } from 'react';
import { FileDown } from 'lucide-react';
import { SocialLinkPill } from '@/components/profile/SocialLinkPill';
import { EducationSection } from '@/components/profile/EducationSection';
import { WorkExperienceSection } from '@/components/profile/WorkExperienceSection';
import { SkillsSection } from '@/components/profile/SkillsSection';
import { CertificationsSection } from '@/components/profile/CertificationsSection';
import { SocialLinksEditor } from '@/components/profile/SocialLinksEditor';
import { useGetProfile } from '@/hooks/useProfile';
import { exportProfileAsPDF } from '@/lib/exportPDF';

type TabId = 'overview' | 'experience' | 'education' | 'skills' | 'certifications';

const tabs: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [editingSocial, setEditingSocial] = useState(false);
  const [exporting, setExporting] = useState(false);
  const { data: profile } = useGetProfile();

  const socialLinks = profile?.socialLinks ?? [];

  function handleExportPDF() {
    if (!profile) return;
    setExporting(true);
    try {
      exportProfileAsPDF(profile, 'resume.pdf');
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="max-w-[880px] animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-end justify-between gap-8 mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#0A0A0B] tracking-tight leading-tight">Profile</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">Your career data, ready for every application.</p>
        </div>

        <div className="flex items-end gap-4">
          <button
            onClick={handleExportPDF}
            disabled={!profile || exporting}
            data-testid="button-export-pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold bg-[#B8FF3C] text-[#0A0A0B] rounded-md hover:bg-[#a5f030] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" />
            {exporting ? 'Exporting…' : 'Export PDF'}
          </button>

          <div className="flex flex-col gap-1.5 w-[200px] shrink-0 pb-0.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-[#6B7280]">Profile strength</span>
              <span className="text-xs font-semibold text-[#0A0A0B] tabular-nums">86%</span>
            </div>
            <div className="h-1 w-full bg-[#E4E7EC] rounded-full overflow-hidden">
              <div className="h-full bg-[#B8FF3C] rounded-full w-[86%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Section tabs */}
      <div className="border-b border-[#E4E7EC] mb-5">
        <nav className="flex gap-6 -mb-px" aria-label="Profile sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              data-testid={`tab-${tab.id}`}
              className={`relative pb-2.5 text-[13px] transition-colors cursor-pointer border-b-2 ${
                activeTab === tab.id
                  ? 'text-[#0A0A0B] font-semibold border-[#B8FF3C]'
                  : 'text-[#6B7280] hover:text-[#0A0A0B] font-medium border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Social links */}
      <div className="flex gap-2 mb-8 items-center">
        {socialLinks.map((link) => (
          <SocialLinkPill key={link.platform} platform={link.platform} url={link.url} />
        ))}
        <button
          onClick={() => setEditingSocial(true)}
          className="text-[12px] text-[#9CA3AF] hover:text-[#0A0A0B] transition-colors px-2 py-0.5 rounded border border-dashed border-[#E4E7EC] hover:border-[#9CA3AF] cursor-pointer"
        >
          Edit links
        </button>
      </div>

      {editingSocial && <SocialLinksEditor onClose={() => setEditingSocial(false)} />}

      {/* Content */}
      <div className="space-y-10">
        {(activeTab === 'overview' || activeTab === 'experience') && <WorkExperienceSection />}
        {(activeTab === 'overview' || activeTab === 'education') && <EducationSection />}
        {(activeTab === 'overview' || activeTab === 'skills') && <SkillsSection />}
        {(activeTab === 'overview' || activeTab === 'certifications') && <CertificationsSection />}
      </div>
    </div>
  );
}
