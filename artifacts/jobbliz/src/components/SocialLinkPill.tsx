import { Linkedin, Github } from 'lucide-react';

interface SocialLinkPillProps {
  platform: 'linkedin' | 'github';
  url: string;
}

export function SocialLinkPill({ platform, url }: SocialLinkPillProps) {
  const Icon = platform === 'linkedin' ? Linkedin : Github;
  const iconColor = platform === 'linkedin' ? '#0A66C2' : '#181717';

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-full">
      <Icon className="w-3.5 h-3.5" style={{ color: iconColor }} />
      <span className="text-xs text-gray-700">{url}</span>
    </div>
  );
}
