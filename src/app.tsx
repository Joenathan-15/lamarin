import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  HomeBrowserNavigation,
  HomeSidebar,
  HomeWorkspace,
} from './components/home-components';
import { LoginScreen } from './components/login-screen';
import {
  CvUpload,
  JobPortalGrid,
  OnboardingStepCard,
  ThemeColorPicker,
  WelcomeIntro,
  type OnboardingStep,
} from './components/onboarding-components';
import { useBrowserNavigation } from './hooks/use-browser-navigation';
import { useThemeColor } from './hooks/use-theme-color';
import {
  getFavoriteJobPortals,
  jobPortals,
  saveSelectedJobPortals,
} from './utils/job-portals';

type OnboardingScreen = 'welcome' | 'login' | OnboardingStep | 'home';

function HomeScreen({ selectedPortalIds }: { selectedPortalIds: string[] }) {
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
          activeTool={activeTool}
          browserUrl={browserNavigation.browserUrl}
          webviewRef={browserNavigation.webviewRef}
        />
      </section>
    </main>
  );
}

function OnboardingFlow() {
  const [screen, setScreen] = React.useState<OnboardingScreen>('welcome');
  const [selectedPortals, setSelectedPortals] = React.useState<string[]>([]);
  const themeColor = useThemeColor();

  React.useEffect(() => {
    window.titleBarOverlay.setVisible(screen === 'home');
  }, [screen]);

  const handleWelcomeComplete = () => {
    setScreen('onboarding-2');
  };

  const handleLoginComplete = () => {
    setScreen('onboarding-3');
  };

  const handleToggleJobPortal = (portalId: string) => {
    setSelectedPortals((currentSelection) => {
      if (currentSelection.includes(portalId)) {
        return currentSelection.filter((selectedId) => selectedId !== portalId);
      }
      return currentSelection.length < 3
        ? [...currentSelection, portalId]
        : currentSelection;
    });
  };

  const handleSkipJobPortalSelection = () => {
    setSelectedPortals([]);
    saveSelectedJobPortals([]);
    setScreen('onboarding-5');
  };

  const handleContinueToFinalStep = () => {
    saveSelectedJobPortals(selectedPortals);
    setScreen('onboarding-5');
  };

  const handleAdvanceOnboarding = () => {
    switch (screen) {
      case 'onboarding-2':
        setScreen('login');
        break;
      case 'onboarding-3':
        setScreen('onboarding-4');
        break;
      case 'onboarding-4':
        handleContinueToFinalStep();
        break;
      case 'onboarding-5':
        setScreen('home');
        break;
      default:
        break;
    }
  };

  const handleReturnToJobPortalSelection = () => {
    setScreen('onboarding-4');
  };

  if (screen === 'home') {
    return <HomeScreen selectedPortalIds={selectedPortals} />;
  }

  if (screen === 'welcome') {
    return (
      <main className="h-screen w-screen overflow-hidden">
        <section className="onboarding-glass-background relative h-full w-full">
          <WelcomeIntro onComplete={handleWelcomeComplete} />
        </section>
      </main>
    );
  }

  if (screen === 'login') {
    return <LoginScreen onAuthenticated={handleLoginComplete} />;
  }

  const onboardingPreview =
    screen === 'onboarding-2' ? (
      <ThemeColorPicker
        themeColor={themeColor.themeColor}
        hue={themeColor.hue}
        saturation={themeColor.saturation}
        brightness={themeColor.brightness}
        onPointerUpdate={themeColor.updateColorFromPointer}
        onAdjustBrightness={themeColor.updateColorFromSaturationAndBrightness}
        onSelectPreset={themeColor.selectThemeColorPreset}
        onSelectAdjacentPreset={themeColor.selectAdjacentThemeColorPreset}
        onReset={themeColor.resetThemeColor}
      />
    ) : screen === 'onboarding-3' ? (
      <CvUpload />
    ) : screen === 'onboarding-4' ? (
      <JobPortalGrid
        selectedPortals={selectedPortals}
        onToggle={handleToggleJobPortal}
      />
    ) : null;

  return (
    <main className="h-screen w-screen overflow-hidden">
      <section className="onboarding-glass-background relative grid h-full w-full place-items-center">
        <OnboardingStepCard
          step={screen}
          onNext={handleAdvanceOnboarding}
          onSkip={handleSkipJobPortalSelection}
          onBack={handleReturnToJobPortalSelection}
          preview={onboardingPreview}
        />
      </section>
    </main>
  );
}

const root = createRoot(document.body);
root.render(<OnboardingFlow />);
