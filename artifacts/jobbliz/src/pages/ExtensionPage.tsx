import { useState } from 'react';
import { Download, Puzzle, CheckCircle2 } from 'lucide-react';

export default function ExtensionPage() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-[#0A0A0B]">Extension</h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Install the JobBliz browser extension to autofill job applications instantly.
        </p>
      </div>

      <div className="bg-white border border-[#E4E7EC] rounded-lg p-8 flex flex-col items-center text-center gap-6">
        <div className="w-14 h-14 rounded-xl bg-[#F7F8FA] border border-[#E4E7EC] flex items-center justify-center">
          <Puzzle className="w-7 h-7 text-[#0A0A0B]" />
        </div>

        <div>
          <h2 className="text-base font-semibold text-[#0A0A0B] mb-1">JobBliz Browser Extension</h2>
          <p className="text-sm text-[#6B7280] max-w-sm mx-auto leading-relaxed">
            One-click autofill for job applications. Works across LinkedIn, Indeed, Greenhouse, Lever, and more.
          </p>
        </div>

        {!revealed ? (
          <button
            data-testid="button-download-extension"
            onClick={() => setRevealed(true)}
            className="flex items-center gap-2 bg-[#B8FF3C] text-[#0A0A0B] font-semibold text-sm px-6 py-2.5 rounded-md hover:bg-[#a8ef2c] transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Extension
          </button>
        ) : (
          <div className="w-full max-w-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 justify-center text-sm text-[#6B7280]">
              <CheckCircle2 className="w-4 h-4 text-[#B8FF3C]" />
              Extension package is ready
            </div>
            <a
              href="#"
              data-testid="link-apk-download"
              onClick={(e) => e.preventDefault()}
              className="flex items-center justify-center gap-2 bg-[#0A0A0B] text-white font-semibold text-sm px-6 py-2.5 rounded-md hover:bg-[#1a1a22] transition-colors"
            >
              <Download className="w-4 h-4" />
              Download .apk
            </a>
            <p className="text-xs text-[#9CA3AF]">
              Available for Chrome, Firefox, and Edge &mdash; coming soon on Safari.
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: 'Applications autofilled', value: '—' },
          { label: 'Time saved', value: '—' },
          { label: 'Extension version', value: 'v0.9 beta' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-[#E4E7EC] rounded-lg p-4">
            <div className="text-xs uppercase tracking-widest text-[#9CA3AF] font-medium mb-1">{stat.label}</div>
            <div className="text-lg font-bold text-[#0A0A0B]">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
