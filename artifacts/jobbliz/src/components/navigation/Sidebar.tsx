import { Link, useMatch, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  FileText,
  Send,
  Puzzle,
  Settings,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface NavItemProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  /** Extra paths that should also count as active for this item */
  alsoActiveFor?: string[];
}

function NavItem({ href, icon, label, alsoActiveFor }: NavItemProps) {
  const { pathname } = useLocation();
  const match = useMatch({ path: href, end: true });
  const isActive = !!match || (alsoActiveFor?.includes(pathname) ?? false);

  return (
    <Link
      to={href}
      className={`flex items-center gap-3 px-4 h-[44px] transition-colors relative ${
        isActive
          ? 'bg-[#1a1a22] text-white border-l-2 border-[#B8FF3C]'
          : 'text-[#A1A8B5] hover:bg-[#1a1a22] hover:text-[#D0D5E0] border-l-2 border-transparent'
      }`}
    >
      <div className={isActive ? 'text-white' : 'text-[#A1A8B5]'}>{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}

export function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <aside className="w-[220px] h-screen bg-[#0C0C0E] fixed left-0 top-0 flex flex-col z-10 border-r border-[#1E2028]">
      <div className="p-6 flex items-center gap-3">
        <div className="relative w-7 h-7 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white">
            <path d="M4 4H14C17.3137 4 20 6.68629 20 10C20 11.5342 19.4243 12.934 18.4727 13.9922C19.7821 14.9392 20.5 16.5186 20.5 18C20.5 20.7614 18.2614 23 15.5 23H4V4Z" fill="currentColor" />
            <path d="M8 8V12H13.5C14.6046 12 15.5 11.1046 15.5 10C15.5 8.89543 14.6046 8 13.5 8H8Z" fill="#0C0C0E" />
            <path d="M8 15V19H14.5C15.6046 19 16.5 18.1046 16.5 17C16.5 15.8954 15.6046 15 14.5 15H8Z" fill="#0C0C0E" />
          </svg>
        </div>
        <h1 className="text-lg font-bold tracking-tight text-white">JobBliz</h1>
      </div>

      <div className="flex-1 flex flex-col py-2 overflow-y-auto">
        <nav className="flex-1 flex flex-col gap-0.5">
          <NavItem href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" />
          <NavItem href="/profile" icon={<User className="w-4 h-4" />} label="Profile" alsoActiveFor={['/']} />
          <NavItem href="/resume" icon={<FileText className="w-4 h-4" />} label="Resume" />
          <NavItem href="/applications" icon={<Send className="w-4 h-4" />} label="Applications" />
          <NavItem href="/extension" icon={<Puzzle className="w-4 h-4" />} label="Extension" />
        </nav>

        <nav className="flex flex-col gap-0.5">
          <NavItem href="/settings" icon={<Settings className="w-4 h-4" />} label="Settings" />
          <NavItem href="/help" icon={<HelpCircle className="w-4 h-4" />} label="Help" />
        </nav>

        {/* User + Logout */}
        <div className="border-t border-[#1E2028] mt-2 pt-3 pb-4 px-3">
          {user && (
            <div className="px-1 mb-3">
              <p className="text-[11px] font-medium text-[#D0D5E0] truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-[10px] text-[#5A6270] truncate mt-0.5">{user.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-1 h-[38px] rounded-md text-[#A1A8B5] hover:bg-[#1a1a22] hover:text-red-400 transition-colors cursor-pointer group"
          >
            <LogOut className="w-4 h-4 group-hover:text-red-400 transition-colors" />
            <span className="text-sm font-medium">Log out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
