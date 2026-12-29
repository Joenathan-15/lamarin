import React from 'react';
import {
  HomeBrowserNavigation,
  HomeSidebar,
  HomeWorkspace,
} from '../components/home-components';
import { useBrowserNavigation } from '../hooks/use-browser-navigation';
import { DashboardPage } from './dashboard-page';
import { jobPortals, getFavoriteJobPortals } from '../utils/job-portals';
import { ProfilePage } from './profile-page';

type HomePageProps = {
  selectedPortalIds: string[];
  onLogout: () => Promise<void>;
};

export function HomePage({ selectedPortalIds, onLogout }: HomePageProps) {
  const [activePortalId, setActivePortalId] = React.useState(
    () => getFavoriteJobPortals(selectedPortalIds)[0]?.id ?? 'linkedin',
  );
  const [activeTool, setActiveTool] = React.useState('Dashboard');
  const favoritePortals = getFavoriteJobPortals(selectedPortalIds);
  const browserNavigation = useBrowserNavigation();

  const handleOpenJobPortal = (portalId: string) => {
    const selectedPortal = jobPortals.find((portal) => portal.id === portalId);
    if (!selectedPortal) return;

    setActivePortalId(selectedPortal.id);
    setActiveTool('Dashboard');
    browserNavigation.navigateToBrowserUrl(selectedPortal.url);
  };

  const handleSelectHomeTool = (toolName: string) => {
    setActiveTool(toolName);
    browserNavigation.showDashboard();
  };

  return (
    <main className="home-glass-background relative grid h-screen w-screen place-items-center overflow-hidden">
      <HomeBrowserNavigation
        activeView={browserNavigation.activeView}
        canGoBack={browserNavigation.canGoBack}
        canGoForward={browserNavigation.canGoForward}
        onBack={browserNavigation.goBackInBrowserHistory}
        onForward={browserNavigation.goForwardInBrowserHistory}
        onReload={browserNavigation.reloadBrowserPage}
        onLogout={onLogout}
      />
      <section className="relative z-1 flex h-full w-full min-h-0 gap-[clamp(10px,1.667cqw,18px)] overflow-hidden p-[clamp(6px,0.833cqw,10px)] @container-size">
        <HomeSidebar
          portals={favoritePortals}
          activePortalId={activePortalId}
          activeTool={activeTool}
          activeView={browserNavigation.activeView}
          addressValue={browserNavigation.addressValue}
          onOpenPortal={handleOpenJobPortal}
          onSelectTool={handleSelectHomeTool}
        />
        <HomeWorkspace
          activeView={browserNavigation.activeView}
          browserUrl={browserNavigation.browserUrl}
          webviewRef={browserNavigation.webviewRef}
        >
          {activeTool === 'Profile' ? (
            <ProfilePage />
          ) : activeTool === 'Dashboard' ? (
            <DashboardPage />
          ) : (
            <div
              className="min-h-0 min-w-0 grow border-0 bg-white"
              aria-label={activeTool}
            />
          )}
        </HomeWorkspace>
      </section>
    </main>
  );
}
