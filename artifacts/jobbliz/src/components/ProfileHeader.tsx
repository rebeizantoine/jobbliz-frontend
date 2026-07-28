interface ProfileTab {
  id: string;
  label: string;
}

const tabs: ProfileTab[] = [
  { id: 'personal', label: 'Personal' },
  { id: 'education', label: 'Education' },
  { id: 'work-experience', label: 'Work Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'equal-employment', label: 'Equal Employment' }
];

export function ProfileHeader() {
  const activeTab = 'personal';

  return (
    <div className="mb-8">
      <h1 className="text-4xl font-extrabold text-black mb-6 tracking-tight">PROFILE</h1>
      
      <div className="flex gap-8 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`pb-3 text-sm relative ${
              tab.id === activeTab
                ? 'text-black font-medium'
                : 'text-gray-500 font-normal'
            }`}
          >
            {tab.label}
            {tab.id === activeTab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
