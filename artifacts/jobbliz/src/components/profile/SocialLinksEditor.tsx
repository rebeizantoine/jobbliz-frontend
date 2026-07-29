import { useState } from 'react';
import { X } from 'lucide-react';
import { useGetProfile, useUpdateProfile, getGetProfileQueryKey } from '@/hooks/useProfile';
import type { Profile, SocialLink } from '@/hooks/useProfile';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';

interface Props {
  onClose: () => void;
}

const PLATFORMS: SocialLink['platform'][] = ['linkedin', 'github'];
const PLACEHOLDERS: Record<SocialLink['platform'], string> = {
  linkedin: 'https://www.linkedin.com/in/yourname',
  github: 'https://github.com/yourname',
};

export function SocialLinksEditor({ onClose }: Props) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: profile } = useGetProfile();
  const { mutate: updateProfile, isPending } = useUpdateProfile({
    mutation: {
      onSuccess: (data) => {
        queryClient.setQueryData(getGetProfileQueryKey(), data);
        onClose();
      },
      onError: () => {
        toast({
          title: 'Could not save links',
          description: 'Your social links could not be saved. Please check your entries and try again.',
          variant: 'destructive',
        });
      },
    },
  });

  const [links, setLinks] = useState<Record<SocialLink['platform'], string>>(() => {
    const map: Record<string, string> = { linkedin: '', github: '' };
    for (const link of profile?.socialLinks ?? []) {
      map[link.platform] = link.url;
    }
    return map as Record<SocialLink['platform'], string>;
  });

  function save() {
    if (!profile) return;
    const socialLinks: SocialLink[] = PLATFORMS.filter((p) => links[p].trim()).map((p) => ({
      platform: p,
      url: links[p].trim(),
    }));
    updateProfile({ data: { ...profile, socialLinks } as Profile });
  }

  return (
    <div className="mb-6 border border-[#E4E7EC] rounded-lg bg-white overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E4E7EC]">
        <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6B7280]">Edit social links</p>
        <button onClick={onClose} className="text-[#9CA3AF] hover:text-[#0A0A0B] transition-colors cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="px-4 py-4 space-y-3">
        {PLATFORMS.map((platform) => (
          <div key={platform}>
            <label className="block text-xs text-[#6B7280] mb-1 capitalize">{platform}</label>
            <input
              className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#B8FF3C] focus:border-[#B8FF3C]"
              value={links[platform]}
              onChange={(e) => setLinks({ ...links, [platform]: e.target.value })}
              placeholder={PLACEHOLDERS[platform]}
            />
          </div>
        ))}
      </div>
      <div className="px-4 py-3 border-t border-[#E4E7EC] flex justify-end gap-2">
        <button
          onClick={onClose}
          className="px-3 py-1.5 text-[12px] font-medium text-[#6B7280] rounded-md border border-[#E4E7EC] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          onClick={save}
          disabled={isPending}
          className="px-4 py-1.5 text-[12px] font-semibold bg-[#B8FF3C] text-[#0A0A0B] rounded-md hover:bg-[#a5f030] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isPending ? 'Saving…' : 'Save'}
        </button>
      </div>
    </div>
  );
}
