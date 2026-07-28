import { Sidebar } from './Sidebar';
import { InsightsPanel } from './InsightsPanel';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <main className="ml-[220px] mr-[320px] min-h-screen px-10 py-8">
        {children}
      </main>
      <InsightsPanel />
    </div>
  );
}
