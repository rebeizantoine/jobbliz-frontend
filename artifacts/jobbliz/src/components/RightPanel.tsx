import { CheckCircle2, ChevronRight, Calendar, Linkedin } from 'lucide-react';

function ProfileStatusCard() {
  return (
    <div className="bg-[#E8F9ED] rounded-lg p-5 mb-4">
      <div className="flex items-start gap-3 mb-4">
        <CheckCircle2 className="w-6 h-6 text-[#22C55E] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-gray-800 leading-relaxed">
          Great job! Your profile is complete and your extension is installed. Start applying effortlessly!
        </p>
      </div>
      <button className="w-full bg-black text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-gray-900 transition-colors">
        Explore Jobs
      </button>
    </div>
  );
}

interface ActionCardProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

function ActionCard({ icon, label, onClick }: ActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors mb-3"
    >
      <div className="text-gray-600">
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-800 flex-1 text-left">
        {label}
      </span>
      <ChevronRight className="w-4 h-4 text-gray-400" />
    </button>
  );
}

export function RightPanel() {
  return (
    <aside className="w-[380px] h-[calc(100vh-40px)] fixed right-0 top-10 bg-white border-l border-gray-200 p-6 overflow-y-auto">
      <ProfileStatusCard />
      
      <div className="mt-6">
        <ActionCard
          icon={<Calendar className="w-5 h-5" />}
          label="Manage My Resume"
        />
        <ActionCard
          icon={<Linkedin className="w-5 h-5" />}
          label="Update Linkedin URL"
        />
      </div>
    </aside>
  );
}
