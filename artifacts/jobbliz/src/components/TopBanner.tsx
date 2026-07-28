import { Flame, ArrowRight } from 'lucide-react';

export function TopBanner() {
  return (
    <div className="bg-[#C3F73A] h-10 flex items-center justify-center px-4">
      <div className="flex items-center gap-2">
        <Flame className="w-4 h-4 text-black" fill="currentColor" />
        <span className="text-sm font-medium text-black">
          Your Special offer ends in 56m 15s. Try Turbo for 7 days with extra 93% off
        </span>
        <button className="ml-2 w-6 h-6 rounded-full bg-black flex items-center justify-center">
          <ArrowRight className="w-3 h-3 text-white" />
        </button>
      </div>
    </div>
  );
}
