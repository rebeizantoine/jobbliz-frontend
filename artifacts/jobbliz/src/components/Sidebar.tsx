import { Link, useRoute } from 'wouter';
import { 
  Briefcase, 
  FileText, 
  User, 
  Bot, 
  GraduationCap, 
  MessageSquare,
  MessageCircle,
  ThumbsUp,
  Settings
} from 'lucide-react';

interface NavItemProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: string;
}

function NavItem({ href, icon, label, badge }: NavItemProps) {
  const [isActive] = useRoute(href);

  return (
    <Link 
      href={href}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors relative ${
        isActive 
          ? 'bg-gray-100 text-black font-semibold' 
          : 'text-gray-700 hover:bg-gray-50'
      }`}
    >
      <div className={isActive ? 'text-[#22C55E]' : 'text-gray-500'}>
        {icon}
      </div>
      <span className="text-sm">{label}</span>
      {badge && (
        <span className="ml-auto text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded">
          {badge}
        </span>
      )}
    </Link>
  );
}

function ReferralCard() {
  return (
    <div className="mx-4 my-6 p-4 bg-[#E8F9ED] rounded-lg">
      <h3 className="text-sm font-semibold text-black mb-1">Refer & Earn</h3>
      <p className="text-xs text-gray-600 leading-relaxed">
        Invite friends or share on LinkedIn to earn extra rewards!
      </p>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="w-[250px] h-screen bg-white border-r border-gray-200 fixed left-0 top-10 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-[#22C55E]">JobBliz</h1>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        <NavItem href="/jobs" icon={<Briefcase className="w-5 h-5" />} label="Jobs" />
        <NavItem href="/resume" icon={<FileText className="w-5 h-5" />} label="Resume" />
        <NavItem href="/" icon={<User className="w-5 h-5" />} label="Profile" />
        <NavItem href="/agent" icon={<Bot className="w-5 h-5" />} label="Agent" />
        <NavItem href="/coaching" icon={<GraduationCap className="w-5 h-5" />} label="Coaching" />
        <NavItem href="/interview" icon={<MessageSquare className="w-5 h-5" />} label="Interview" badge="NEW" />

        <ReferralCard />
      </nav>

      <nav className="px-3 pb-6 space-y-1">
        <NavItem href="/messages" icon={<MessageCircle className="w-5 h-5" />} label="Messages" />
        <NavItem href="/feedback" icon={<ThumbsUp className="w-5 h-5" />} label="Feedback" />
        <NavItem href="/settings" icon={<Settings className="w-5 h-5" />} label="Settings" />
      </nav>
    </aside>
  );
}
