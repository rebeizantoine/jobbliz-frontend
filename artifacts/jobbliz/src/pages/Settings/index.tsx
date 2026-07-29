import { useState } from 'react';
import { Check, ChevronRight, Bell, Shield, Palette, AlertTriangle, Download } from 'lucide-react';

// Notification preferences stored locally
const NOTIF_KEY = 'jb_notif_prefs';
const PREFS_KEY = 'jb_user_prefs';

interface NotifPrefs {
  applicationUpdates: boolean;
  profileReminders: boolean;
  weeklyDigest: boolean;
  productNews: boolean;
}

interface UserPrefs {
  displayName: string;
  headline: string;
  dateFormat: 'dd/mm/yyyy' | 'mm/dd/yyyy' | 'yyyy-mm-dd';
  theme: 'system' | 'light' | 'dark';
}

function loadNotifs(): Partial<NotifPrefs> {
  try {
    return JSON.parse(localStorage.getItem(NOTIF_KEY) ?? '{}') as Partial<NotifPrefs>;
  } catch { return {}; }
}

function loadPrefs(): Partial<UserPrefs> {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}');
  } catch { return {}; }
}

const defaultNotifs: NotifPrefs = {
  applicationUpdates: true,
  profileReminders: true,
  weeklyDigest: false,
  productNews: false,
};

const defaultPrefs: UserPrefs = {
  displayName: '',
  headline: '',
  dateFormat: 'dd/mm/yyyy',
  theme: 'system',
};

export default function SettingsPage() {
  const [notifs, setNotifs] = useState<NotifPrefs>(() => ({ ...defaultNotifs, ...loadNotifs() }));
  const [prefs, setPrefs] = useState<UserPrefs>(() => ({ ...defaultPrefs, ...loadPrefs() }));
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  function savePrefs(updated: Partial<UserPrefs>) {
    const next = { ...prefs, ...updated };
    setPrefs(next);
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    setSavedBanner('profile');
    setTimeout(() => setSavedBanner(null), 2000);
  }

  function toggleNotif(key: keyof NotifPrefs) {
    const next = { ...notifs, [key]: !notifs[key] };
    setNotifs(next);
    localStorage.setItem(NOTIF_KEY, JSON.stringify(next));
  }

  return (
    <div className="max-w-[640px]">
      <div className="mb-8">
        <h1 className="text-[22px] font-bold text-[#0A0A0B] tracking-tight leading-tight">Settings</h1>
        <p className="text-[13px] text-[#6B7280] mt-1">Manage your account and preferences.</p>
      </div>

      {/* Profile / display info */}
      <Section icon={<ChevronRight className="w-4 h-4" />} label="Profile">
        <SettingField label="Display name" description="How your name appears in the app">
          <InlineInput
            value={prefs.displayName}
            placeholder="e.g. Jane Smith"
            onSave={(v) => savePrefs({ displayName: v })}
          />
        </SettingField>
        <SettingField label="Headline" description="Short role or tagline shown on your profile">
          <InlineInput
            value={prefs.headline}
            placeholder="e.g. Full-Stack Developer"
            onSave={(v) => savePrefs({ headline: v })}
          />
        </SettingField>
        {savedBanner === 'profile' && (
          <div className="px-5 py-2.5 flex items-center gap-2 bg-[#f0ffe0] border-t border-[#c6f08e]">
            <Check className="w-3.5 h-3.5 text-[#3a6b00]" />
            <span className="text-[12px] text-[#3a6b00] font-medium">Saved</span>
          </div>
        )}
      </Section>

      {/* Account */}
      <Section icon={<Shield className="w-4 h-4" />} label="Account">
        <SettingRow label="Email address" description="Your sign-in email">
          <span className="text-[13px] text-[#9CA3AF]">—</span>
        </SettingRow>
        <SettingRow label="Password" description="Last changed: never">
          <button
            disabled
            className="text-[12px] font-medium text-[#9CA3AF] border border-[#E4E7EC] px-3 py-1.5 rounded-md opacity-60 cursor-not-allowed"
          >
            Change
          </button>
        </SettingRow>
        <SettingRow label="Two-factor authentication" description="Add an extra layer of security">
          <span className="text-[12px] text-[#9CA3AF] bg-[#F3F4F6] px-2 py-0.5 rounded-full">Off</span>
        </SettingRow>
        <div className="px-5 py-3 bg-[#F9FAFB] border-t border-[#E4E7EC]">
          <p className="text-[12px] text-[#9CA3AF]">
            Account management will become available once authentication is set up.
          </p>
        </div>
      </Section>

      {/* Notifications */}
      <Section icon={<Bell className="w-4 h-4" />} label="Notifications">
        <NotifToggle
          label="Application status updates"
          description="Get notified when an application status changes"
          checked={notifs.applicationUpdates}
          onChange={() => toggleNotif('applicationUpdates')}
        />
        <NotifToggle
          label="Profile completion reminders"
          description="Nudges to fill in missing profile sections"
          checked={notifs.profileReminders}
          onChange={() => toggleNotif('profileReminders')}
        />
        <NotifToggle
          label="Weekly digest"
          description="A summary of your job search activity each Monday"
          checked={notifs.weeklyDigest}
          onChange={() => toggleNotif('weeklyDigest')}
        />
        <NotifToggle
          label="Product news"
          description="New features and updates from JobBliz"
          checked={notifs.productNews}
          onChange={() => toggleNotif('productNews')}
        />
      </Section>

      {/* Preferences */}
      <Section icon={<Palette className="w-4 h-4" />} label="Preferences">
        <SettingRow label="Date format" description="How dates are displayed throughout the app">
          <select
            value={prefs.dateFormat}
            onChange={(e) => savePrefs({ dateFormat: e.target.value as UserPrefs['dateFormat'] })}
            className="text-[12px] border border-[#E4E7EC] rounded-md px-2.5 py-1.5 text-[#374151] focus:outline-none focus:border-[#0A0A0B] bg-white cursor-pointer"
          >
            <option value="dd/mm/yyyy">DD/MM/YYYY</option>
            <option value="mm/dd/yyyy">MM/DD/YYYY</option>
            <option value="yyyy-mm-dd">YYYY-MM-DD</option>
          </select>
        </SettingRow>
        <SettingRow label="Appearance" description="Interface colour scheme">
          <div className="flex gap-1.5">
            {(['system', 'light', 'dark'] as const).map((t) => (
              <button
                key={t}
                onClick={() => savePrefs({ theme: t })}
                className={`text-[12px] capitalize px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                  prefs.theme === t
                    ? 'border-[#0A0A0B] bg-[#0A0A0B] text-white'
                    : 'border-[#E4E7EC] text-[#6B7280] hover:border-[#9CA3AF]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </SettingRow>
      </Section>

      {/* Data export */}
      <Section icon={<Download className="w-4 h-4" />} label="Data">
        <SettingRow label="Export your data" description="Download all your profile and application data as JSON">
          <button
            onClick={() => {
              const data = { exportedAt: new Date().toISOString(), preferences: prefs };
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = 'jobbliz-export.json';
              a.click();
            }}
            className="text-[12px] font-medium text-[#374151] border border-[#E4E7EC] px-3 py-1.5 rounded-md hover:border-[#9CA3AF] transition-colors cursor-pointer"
          >
            Export
          </button>
        </SettingRow>
      </Section>

      {/* Danger zone */}
      <div className="border border-red-200 rounded-lg overflow-hidden mb-8">
        <div className="flex items-center gap-2 px-5 py-3.5 bg-red-50 border-b border-red-200">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <span className="text-[11px] uppercase tracking-wider text-red-600 font-semibold">Danger zone</span>
        </div>
        <div className="bg-white px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-[#0A0A0B]">Delete account</p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">Permanently remove your account and all data.</p>
          </div>
          <button
            disabled
            className="text-[12px] font-medium text-red-500 border border-red-200 px-3 py-1.5 rounded-md opacity-50 cursor-not-allowed"
          >
            Delete account
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── shared sub-components ─────────────────────────────────── */

function Section({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-[#9CA3AF]">{icon}</span>
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280]">{label}</h2>
      </div>
      <div className="bg-white border border-[#E4E7EC] rounded-lg divide-y divide-[#E4E7EC] overflow-hidden">
        {children}
      </div>
    </section>
  );
}

function SettingRow({ label, description, children }: { label: string; description: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <div>
        <p className="text-[13px] font-medium text-[#0A0A0B]">{label}</p>
        <p className="text-[12px] text-[#9CA3AF]">{description}</p>
      </div>
      {children}
    </div>
  );
}

function SettingField({ label, description, children }: { label: string; description: string; children: React.ReactNode }) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-medium text-[#0A0A0B] mb-0.5">{label}</p>
          <p className="text-[12px] text-[#9CA3AF]">{description}</p>
        </div>
        <div className="w-56 shrink-0">{children}</div>
      </div>
    </div>
  );
}

function InlineInput({ value, placeholder, onSave }: { value: string; placeholder: string; onSave: (v: string) => void }) {
  const [local, setLocal] = useState(value);
  const [focused, setFocused] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={local}
        placeholder={placeholder}
        onChange={(e) => setLocal(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => { setFocused(false); if (local !== value) onSave(local); }}
        onKeyDown={(e) => { if (e.key === 'Enter') { (e.target as HTMLInputElement).blur(); } }}
        className="flex-1 min-w-0 px-3 py-1.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#0A0A0B] placeholder:text-[#C1C8D4] focus:outline-none focus:border-[#0A0A0B] transition-colors"
      />
      {local !== value && (
        <button
          onClick={() => onSave(local)}
          className="text-[12px] font-semibold text-white bg-[#0A0A0B] px-2.5 py-1.5 rounded-md hover:bg-[#1a1a22] transition-colors shrink-0 cursor-pointer"
        >
          Save
        </button>
      )}
    </div>
  );
}

function NotifToggle({ label, description, checked, onChange }: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <div>
        <p className="text-[13px] font-medium text-[#0A0A0B]">{label}</p>
        <p className="text-[12px] text-[#9CA3AF]">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative w-10 h-5.5 rounded-full shrink-0 transition-colors cursor-pointer focus:outline-none ${checked ? 'bg-[#0A0A0B]' : 'bg-[#D1D5DB]'}`}
        style={{ height: '22px', width: '40px' }}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-[18px] h-[18px] bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-[18px]' : 'translate-x-0'}`}
        />
      </button>
    </div>
  );
}
