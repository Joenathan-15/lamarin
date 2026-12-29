import React from 'react';
import {
  FileText,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import type { JobPortal } from '../utils/job-portals';

export type ElectronWebviewElement = HTMLElement & {
  canGoBack: () => boolean;
  canGoForward: () => boolean;
  getURL: () => string;
  getTitle: () => string;
  goBack: () => void;
  goForward: () => void;
  reload: () => void;
};

type ElectronWebviewProps = {
  className: string;
  src: string;
  webpreferences: string;
  ref?: React.Ref<ElectronWebviewElement>;
};

const ElectronWebview =
  'webview' as unknown as React.ComponentType<ElectronWebviewProps>;

const homeNavigationItems: { name: string; Icon: LucideIcon }[] = [
  { name: 'Profile', Icon: UserRound },
  { name: 'Dashboard', Icon: LayoutDashboard },
  { name: 'Personalize CV', Icon: FileText },
];

type HomeBrowserNavigationProps = {
  activeView: 'dashboard' | 'browser';
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
  onReload: () => void;
  onLogout: () => Promise<void>;
};

export function HomeBrowserNavigation({
  activeView,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  onReload,
  onLogout,
}: HomeBrowserNavigationProps) {
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);
  const [logoutErrorMessage, setLogoutErrorMessage] = React.useState('');
  const controlClassName =
    'grid size-7 shrink-0 place-items-center rounded-md border-0 bg-transparent p-0 text-inherit text-[clamp(16px,2.5cqh,20px)] leading-none cursor-pointer [-webkit-app-region:no-drag] enabled:hover:bg-white/[0.12] disabled:cursor-default disabled:opacity-[0.42]';

  const handleLogoutClick = async () => {
    setIsLoggingOut(true);
    setLogoutErrorMessage('');

    try {
      await onLogout();
    } catch (error) {
      setLogoutErrorMessage(
        error instanceof Error ? error.message : 'Could not log out.',
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="absolute inset-x-0 top-0 z-3 flex h-8 items-center justify-between border-b border-white/20 pl-2 pr-[calc(100vw-env(titlebar-area-x,0px)-env(titlebar-area-width,100vw))] [-webkit-app-region:drag]">
      <div
        className="relative z-1 flex items-center gap-0.5 [-webkit-app-region:no-drag]"
        role="group"
        aria-label="Browser navigation"
      >
        <button
          className={controlClassName}
          type="button"
          aria-label="Go back"
          disabled={activeView !== 'browser' || !canGoBack}
          onClick={onBack}
        >
          ‹
        </button>
        <button
          className={controlClassName}
          type="button"
          aria-label="Go forward"
          disabled={activeView !== 'browser' || !canGoForward}
          onClick={onForward}
        >
          ›
        </button>
        <button
          className={controlClassName}
          type="button"
          aria-label="Reload page"
          disabled={activeView !== 'browser'}
          onClick={onReload}
        >
          ↻
        </button>
      </div>
      <div className="relative z-1 ml-auto flex items-center gap-2 [-webkit-app-region:no-drag]">
        {logoutErrorMessage && (
          <span
            className="max-w-52 truncate text-[11px] text-red-200"
            role="alert"
            title={logoutErrorMessage}
          >
            {logoutErrorMessage}
          </span>
        )}
        <button
          className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border-0 bg-transparent px-2 text-[11px] text-white/85 cursor-pointer enabled:hover:bg-white/[0.12] enabled:hover:text-white disabled:cursor-wait disabled:opacity-60"
          type="button"
          aria-label="Log out"
          disabled={isLoggingOut}
          onClick={() => void handleLogoutClick()}
        >
          {isLoggingOut ? (
            <LoaderCircle
              className="size-3.5 animate-spin"
              aria-hidden="true"
            />
          ) : (
            <LogOut className="size-3.5" aria-hidden="true" />
          )}
          <span>{isLoggingOut ? 'Logging out…' : 'Log out'}</span>
        </button>
      </div>
    </div>
  );
}

type HomeSidebarProps = {
  portals: JobPortal[];
  activePortalId: string;
  activeTool: string;
  activeView: 'dashboard' | 'browser';
  addressValue: string;
  onOpenPortal: (portalId: string) => void;
  onSelectTool: (toolName: string) => void;
};

export function HomeSidebar({
  portals,
  activePortalId,
  activeTool,
  activeView,
  addressValue,
  onOpenPortal,
  onSelectTool,
}: HomeSidebarProps) {
  return (
    <aside className="[--home-sidebar-inset:clamp(10px,1.667cqw,16px)] flex w-[clamp(120px,17%,250px)] min-h-0 min-w-0 shrink-0 basis-[clamp(120px,17%,250px)] flex-col gap-[clamp(4px,0.667cqh,8px)] overflow-hidden bg-transparent p-0 text-white">
      <div className="flex h-[clamp(64px,11.3%,88px)] shrink-0 basis-[clamp(64px,11.3%,88px)] flex-col justify-between px-(--home-sidebar-inset) py-[clamp(5px,0.833cqh,10px)] box-border">
        <div className="min-h-[clamp(12px,2.5cqh,24px)]" aria-hidden="true" />
        <div className="grid h-[clamp(28px,4.5cqh,36px)] w-[calc(100%+var(--home-sidebar-inset)+var(--home-sidebar-inset))] shrink-0 basis-[clamp(28px,4.5cqh,36px)] -ml-(--home-sidebar-inset) place-items-center overflow-hidden rounded-[clamp(6px,0.667cqw,10px)] bg-[rgba(17,23,33,0.52)] px-[clamp(6px,0.833cqw,10px)] box-border text-[clamp(12px,1.5cqw,14px)] font-normal text-white">
          <input
            className="w-full min-w-0 border-0 bg-transparent p-0 text-inherit outline-none placeholder:text-white/70"
            aria-label="Current page address"
            autoComplete="off"
            readOnly
            value={addressValue}
            placeholder="No page open"
          />
        </div>
      </div>
      <div
        className="grid h-[clamp(38px,6.4%,54px)] w-full shrink-0 basis-[clamp(38px,6.4%,54px)] grid-cols-3 gap-x-[clamp(4px,0.833cqw,8px)] gap-y-[clamp(6px,1.667cqh,10px)] px-[clamp(5px,0.833cqw,8px)] box-border"
        aria-label="Favorite portals"
      >
        {portals.map((portal) => (
          <button
            key={portal.id}
            className={`grid min-h-0 min-w-0 place-items-center overflow-hidden rounded-[clamp(6px,0.833cqw,12px)] border-0 bg-[#1c1c1e] p-0 text-white cursor-pointer hover:outline-2 hover:outline-white/70 hover:-outline-offset-1 ${activePortalId === portal.id ? 'outline-2 outline-white/70 -outline-offset-1' : ''}`}
            type="button"
            title={portal.name}
            aria-label={`Open ${portal.name}`}
            aria-pressed={activePortalId === portal.id}
            onClick={() => onOpenPortal(portal.id)}
          >
            {portal.logo ? (
              <img
                className="block h-auto w-auto max-h-[calc(100%-12px)] max-w-[calc(100%-12px)] object-contain object-center"
                src={portal.logo}
                alt=""
              />
            ) : (
              <span>{portal.mark?.slice(0, 1)}</span>
            )}
          </button>
        ))}
      </div>

      <nav
        className="flex min-h-0 shrink-0 flex-col gap-[clamp(3px,0.5cqh,6px)] overflow-hidden p-[clamp(6px,0.833cqw,12px)] box-border"
        aria-label="Tools"
      >
        <p className="mb-[clamp(3px,0.5cqh,6px)] ml-[clamp(4px,0.5cqw,8px)] text-[clamp(12px,1.333cqw,14px)] font-normal text-white/80">
          Tools
        </p>
        {homeNavigationItems.map((tool) => {
          const isActive =
            activeView === 'dashboard' && activeTool === tool.name;
          const ToolIcon = tool.Icon;
          return (
            <button
              key={tool.name}
              className={`flex min-h-0 w-full items-center justify-start gap-[clamp(6px,0.833cqw,10px)] rounded-[clamp(4px,0.5cqw,8px)] border-0 px-[clamp(8px,1.333cqw,12px)] py-[clamp(4px,0.75cqh,8px)] box-border font-[inherit] text-left text-[clamp(12px,1.333cqw,14px)] text-white/88 cursor-pointer hover:bg-white/[0.14] hover:text-white ${isActive ? 'bg-white/[0.14] text-white' : 'bg-transparent'}`}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectTool(tool.name)}
            >
              <span
                className="inline-grid w-[clamp(14px,1.667cqw,18px)] shrink-0 basis-[clamp(14px,1.667cqw,18px)] place-items-center"
                aria-hidden="true"
              >
                <ToolIcon
                  className="size-[clamp(12px,1.333cqw,16px)]"
                  strokeWidth={1.8}
                />
              </span>
              <span>{tool.name}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

type HomeWorkspaceProps = {
  activeView: 'dashboard' | 'browser';
  browserUrl: string;
  webviewRef: React.Ref<ElectronWebviewElement>;
  children: React.ReactNode;
};

export function HomeWorkspace({
  activeView,
  browserUrl,
  webviewRef,
  children,
}: HomeWorkspaceProps) {
  return (
    <section className="mt-6 flex min-h-0 min-w-0 grow flex-col overflow-hidden rounded-[clamp(8px,0.917cqw,14px)] bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(241,244,255,0.9))] text-[#20232d] backdrop-blur-[26px] backdrop-saturate-[1.4]">
      {activeView === 'browser' ? (
        <ElectronWebview
          ref={webviewRef}
          className="min-h-0 min-w-0 grow border-0 bg-white"
          src={browserUrl}
          webpreferences="contextIsolation=yes,nodeIntegration=no,sandbox=yes"
        />
      ) : (
        children
      )}
    </section>
  );
}
