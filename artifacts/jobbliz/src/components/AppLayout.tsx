import { useLocation } from 'wouter';
import { Sidebar } from './Sidebar';
import { InsightsPanel } from './InsightsPanel';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();

  const isProfile = location === '/' || location === '/profile';
  const isExtension = location === '/extension';
  const showRightPanel = isProfile || isExtension;

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <main
        className={`ml-[220px] ${showRightPanel ? 'mr-[320px]' : ''} min-h-screen px-10 py-8`}
      >
        {children}
      </main>
      {isProfile && <InsightsPanel variant="profile" />}
      {isExtension && <InsightsPanel variant="extension" />}
    </div>
  );
}
