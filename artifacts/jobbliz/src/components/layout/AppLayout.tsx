import { useLocation } from 'react-router-dom';
import { Sidebar } from '@/components/navigation/Sidebar';
import { InsightsPanel } from './InsightsPanel';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation();

  const isProfile = pathname === '/' || pathname === '/profile';
  const isExtension = pathname === '/extension';
  const showRightPanel = isProfile || isExtension;

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <main
        className={`ml-[220px] ${showRightPanel ? 'xl:mr-[320px]' : ''} min-h-screen px-6 xl:px-10 py-8`}
      >
        {children}
      </main>
      {isProfile && (
        <div className="hidden xl:block">
          <InsightsPanel variant="profile" />
        </div>
      )}
      {isExtension && (
        <div className="hidden xl:block">
          <InsightsPanel variant="extension" />
        </div>
      )}
    </div>
  );
}
