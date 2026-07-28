import { Linkedin, Github } from 'lucide-react';

interface SocialLinkPillProps {
  platform: 'linkedin' | 'github';
  url: string;
}

export function SocialLinkPill({ platform, url }: SocialLinkPillProps) {
  const Icon = platform === 'linkedin' ? Linkedin : Github;
  
  // Format the URL to just show the username/handle
  const formattedUrl = url.replace(/https?:\/\/(www\.)?(linkedin\.com\/in\/|github\.com\/)/, '').replace(/\/$/, '');

  return (
    <a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white hover:bg-gray-50 border border-gray-200 rounded-sm transition-colors group cursor-pointer"
    >
      <Icon className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#0A0A0B] transition-colors" />
      <span className="text-xs text-[#6B7280] group-hover:text-[#0A0A0B] transition-colors font-medium">
        {formattedUrl}
      </span>
    </a>
  );
}
