import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { AppLayout } from '@/components/AppLayout';
import ProfilePage from '@/pages/ProfilePage';
import PlaceholderPage from '@/pages/placeholder-page';

const queryClient = new QueryClient();

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={ProfilePage} />
        <Route path="/jobs" component={() => <PlaceholderPage title="Jobs" />} />
        <Route path="/resume" component={() => <PlaceholderPage title="Resume" />} />
        <Route path="/agent" component={() => <PlaceholderPage title="Agent" />} />
        <Route path="/coaching" component={() => <PlaceholderPage title="Coaching" />} />
        <Route path="/interview" component={() => <PlaceholderPage title="Interview" />} />
        <Route path="/messages" component={() => <PlaceholderPage title="Messages" />} />
        <Route path="/feedback" component={() => <PlaceholderPage title="Feedback" />} />
        <Route path="/settings" component={() => <PlaceholderPage title="Settings" />} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
