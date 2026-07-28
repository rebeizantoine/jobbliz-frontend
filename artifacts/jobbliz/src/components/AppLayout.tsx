import { TopBanner } from './TopBanner';
import { Sidebar } from './Sidebar';
import { RightPanel } from './RightPanel';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <TopBanner />
      <Sidebar />
      <main className="ml-[250px] mr-[380px] min-h-[calc(100vh-40px)] pt-8 px-8">
        {children}
      </main>
      <RightPanel />
    </div>
  );
}
