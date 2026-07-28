import { BarChart2, Pencil, Upload, ChevronRight } from 'lucide-react';

export function InsightsPanel() {
  return (
    <aside className="w-[320px] h-screen bg-[#111318] fixed right-0 top-0 border-l border-[#1E2028] p-6 flex flex-col z-10 overflow-y-auto">
      <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#6B7280] font-semibold mb-6">
        Insights
      </h2>

      {/* Section 1: Profile Strength */}
      <div className="mb-8">
        <h3 className="text-xs uppercase tracking-widest text-[#6B7280] mb-2 font-medium">Profile Strength</h3>
        <div className="flex items-baseline gap-1 mb-3">
          <span className="text-3xl font-bold text-white leading-none">86</span>
          <span className="text-lg text-[#B8FF3C] font-semibold">%</span>
        </div>
        <div className="h-1 w-full bg-[#1E2028] rounded-full overflow-hidden mb-2">
          <div className="h-full bg-[#B8FF3C] rounded-full w-[86%]" />
        </div>
        <p className="text-xs text-[#6B7280]">3 improvements available</p>
      </div>

      {/* Section 2: Resume Score */}
      <div className="mb-8">
        <h3 className="text-xs uppercase tracking-widest text-[#6B7280] mb-2 font-medium">Resume Score</h3>
        <div className="flex items-baseline gap-1 mb-3">
          <span className="text-3xl font-bold text-white leading-none">75</span>
          <span className="text-base text-[#6B7280] font-medium">/100</span>
        </div>
        <div className="h-1 w-full bg-[#1E2028] rounded-full overflow-hidden mb-6">
          <div className="h-full bg-[#B8FF3C] rounded-full w-[75%]" />
        </div>
        <button className="w-full bg-[#B8FF3C] hover:bg-[#a6eb36] transition-colors text-[#0A0A0B] py-2.5 rounded-sm font-semibold text-sm cursor-pointer">
          Improve Profile →
        </button>
      </div>

      <div className="border-t border-[#1E2028] my-6" />

      {/* Quick Actions */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-[#6B7280] mb-3 font-medium">Quick Actions</h3>
        <div className="flex flex-col">
          <button className="flex items-center gap-3 py-3 border-b border-[#1E2028] text-[#A1A8B5] hover:text-white transition-colors group cursor-pointer text-left w-full">
            <Upload className="w-4 h-4" />
            <span className="text-sm flex-1 font-medium">Upload Resume</span>
            <ChevronRight className="w-4 h-4 text-[#6B7280] group-hover:text-white transition-colors" />
          </button>
          <button className="flex items-center gap-3 py-3 border-b border-[#1E2028] text-[#A1A8B5] hover:text-white transition-colors group cursor-pointer text-left w-full">
            <BarChart2 className="w-4 h-4" />
            <span className="text-sm flex-1 font-medium">Analyze Resume</span>
            <ChevronRight className="w-4 h-4 text-[#6B7280] group-hover:text-white transition-colors" />
          </button>
          <button className="flex items-center gap-3 py-3 border-b border-[#1E2028] text-[#A1A8B5] hover:text-white transition-colors group cursor-pointer text-left w-full">
            <Pencil className="w-4 h-4" />
            <span className="text-sm flex-1 font-medium">Edit Profile</span>
            <ChevronRight className="w-4 h-4 text-[#6B7280] group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </aside>
  );
}
