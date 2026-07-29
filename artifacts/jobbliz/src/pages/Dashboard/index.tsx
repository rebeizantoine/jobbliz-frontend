import { useNavigate } from 'react-router-dom';
import { User, FileText, Send, Puzzle, ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { useGetProfile } from '@/hooks/useProfile';
import type { Profile } from '@/hooks/useProfile';

function calcCompletion(profile: Profile): { score: number; sections: { label: string; done: boolean }[] } {
  const sections = [
    { label: 'Work experience', done: profile.workExperience.length > 0 },
    { label: 'Education', done: profile.education.length > 0 },
    { label: 'Skills', done: profile.skills.length > 0 },
    { label: 'Social links', done: profile.socialLinks.length > 0 },
    { label: 'Certifications', done: profile.certifications.length > 0 },
  ];
  const done = sections.filter((s) => s.done).length;
  const score = Math.round((done / sections.length) * 100);
  return { score, sections };
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: profile, isLoading } = useGetProfile();

  const completion = profile ? calcCompletion(profile) : null;
  const score = completion?.score ?? 0;
  const sections = completion?.sections ?? [];

  return (
    <div className="max-w-[880px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[22px] font-bold text-[#0A0A0B] tracking-tight leading-tight">Dashboard</h1>
        <p className="text-[13px] text-[#6B7280] mt-1">Your job-search overview at a glance.</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Profile Completion */}
        <div className="bg-white border border-[#E4E7EC] rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">Profile Completion</span>
            <User className="w-4 h-4 text-[#9CA3AF]" />
          </div>
          {isLoading ? (
            <div className="h-8 bg-[#F3F4F6] rounded animate-pulse mb-3" />
          ) : (
            <>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-3xl font-bold text-[#0A0A0B]">{score}</span>
                <span className="text-base text-[#B8FF3C] font-semibold">%</span>
              </div>
              <div className="h-1 w-full bg-[#E4E7EC] rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-[#B8FF3C] rounded-full transition-all duration-500"
                  style={{ width: `${score}%` }}
                />
              </div>
            </>
          )}
          <button
            onClick={() => navigate('/profile')}
            className="text-[12px] font-medium text-[#6B7280] hover:text-[#0A0A0B] transition-colors flex items-center gap-1 cursor-pointer"
          >
            {score < 100 ? 'Complete profile' : 'View profile'} <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Resume Score */}
        <div className="bg-white border border-[#E4E7EC] rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">Resume Score</span>
            <FileText className="w-4 h-4 text-[#9CA3AF]" />
          </div>
          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-3xl font-bold text-[#0A0A0B]">—</span>
          </div>
          <div className="h-1 w-full bg-[#E4E7EC] rounded-full overflow-hidden mb-3" />
          <button
            onClick={() => navigate('/resume')}
            className="text-[12px] font-medium text-[#6B7280] hover:text-[#0A0A0B] transition-colors flex items-center gap-1 cursor-pointer"
          >
            Upload resume <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Profile checklist */}
      {!isLoading && score < 100 && (
        <div className="bg-white border border-[#E4E7EC] rounded-lg mb-6">
          <div className="px-5 py-4 border-b border-[#E4E7EC]">
            <p className="text-sm font-semibold text-[#0A0A0B]">Complete your profile</p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">
              {sections.filter((s) => s.done).length} of {sections.length} sections filled in
            </p>
          </div>
          <div className="px-5 py-3 divide-y divide-[#F3F4F6]">
            {sections.map((s) => (
              <button
                key={s.label}
                onClick={() => navigate('/profile')}
                className="w-full flex items-center gap-3 py-2.5 cursor-pointer group"
              >
                {s.done ? (
                  <CheckCircle2 className="w-4 h-4 text-[#B8FF3C] shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#D1D5DB] shrink-0" />
                )}
                <span
                  className={`text-[13px] flex-1 text-left transition-colors ${
                    s.done ? 'text-[#6B7280] line-through' : 'text-[#0A0A0B] group-hover:text-[#374151]'
                  }`}
                >
                  {s.label}
                </span>
                {!s.done && <ArrowRight className="w-3 h-3 text-[#D1D5DB] group-hover:text-[#9CA3AF] transition-colors" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Recent Applications */}
      <div className="bg-white border border-[#E4E7EC] rounded-lg mb-6">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E4E7EC]">
          <div className="flex items-center gap-2">
            <Send className="w-4 h-4 text-[#9CA3AF]" />
            <span className="text-sm font-semibold text-[#0A0A0B]">Recent Applications</span>
          </div>
          <button
            onClick={() => navigate('/applications')}
            className="text-[12px] text-[#6B7280] hover:text-[#0A0A0B] transition-colors flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="px-5 py-10 text-center">
          <p className="text-[13px] text-[#9CA3AF]">No applications yet.</p>
          <p className="text-[12px] text-[#C1C8D4] mt-1">
            Track jobs you apply to in the{' '}
            <button onClick={() => navigate('/applications')} className="underline cursor-pointer hover:text-[#9CA3AF]">
              Applications
            </button>{' '}
            tab.
          </p>
        </div>
      </div>

      {/* Extension + Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-[#E4E7EC] rounded-lg p-5">
          <div className="flex items-center gap-2 mb-3">
            <Puzzle className="w-4 h-4 text-[#9CA3AF]" />
            <span className="text-sm font-semibold text-[#0A0A0B]">Browser Extension</span>
          </div>
          <p className="text-[12px] text-[#9CA3AF] mb-4">
            Capture job listings and auto-fill applications with one click.
          </p>
          <button
            onClick={() => navigate('/extension')}
            className="text-[12px] font-semibold bg-[#B8FF3C] text-[#0A0A0B] px-3 py-1.5 rounded-md hover:bg-[#a6eb36] transition-colors cursor-pointer"
          >
            Get extension
          </button>
        </div>

        <div className="bg-white border border-[#E4E7EC] rounded-lg p-5">
          <span className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold block mb-4">Quick Actions</span>
          <div className="flex flex-col gap-1">
            {[
              { label: 'Edit profile', path: '/profile' },
              { label: 'Upload resume', path: '/resume' },
              { label: 'Track an application', path: '/applications' },
              { label: 'Get the extension', path: '/extension' },
            ].map(({ label, path }) => (
              <button
                key={label}
                onClick={() => navigate(path)}
                className="text-[13px] text-left text-[#6B7280] hover:text-[#0A0A0B] hover:bg-[#F9FAFB] transition-colors flex items-center gap-2 px-2 py-2 rounded-md -mx-2 cursor-pointer"
              >
                <ArrowRight className="w-3 h-3 shrink-0 text-[#D1D5DB]" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
