import type { ReactNode } from 'react';
import { Route, Router as WouterRouter, Switch, useLocation } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { useRouteScroll } from '@/lib/navigation';
import Home from '@/pages/home';
import NotFound from '@/pages/not-found';
import TankPage from '@/pages/tank';

function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  useRouteScroll(location);
  return (
    <div className="site">
      <SiteHeader />
      <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>
      <SiteFooter />
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Shell>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/tank/:id" component={TankPage} />
          <Route component={NotFound} />
        </Switch>
      </Shell>
    </WouterRouter>
  );
}

export default App;
