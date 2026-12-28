import React from 'react';
import type { ElectronWebviewElement } from '../components/home-components';
import {
  readTemporaryBrowserUrl,
  saveTemporaryBrowserUrl,
} from '../utils/browser-session';

type BrowserView = 'dashboard' | 'browser';

export function useBrowserNavigation() {
  const [initialBrowserUrl] = React.useState(readTemporaryBrowserUrl);
  const [browserUrl, setBrowserUrl] = React.useState(
    initialBrowserUrl ?? 'about:blank',
  );
  const [activeView, setActiveView] = React.useState<BrowserView>(
    initialBrowserUrl ? 'browser' : 'dashboard',
  );
  const [addressValue, setAddressValue] = React.useState(
    initialBrowserUrl ?? 'https://linkedin.com',
  );
  const [canGoBack, setCanGoBack] = React.useState(false);
  const [canGoForward, setCanGoForward] = React.useState(false);
  const webviewRef = React.useRef<ElectronWebviewElement | null>(null);

  React.useEffect(() => {
    saveTemporaryBrowserUrl(browserUrl);
  }, [browserUrl]);

  React.useEffect(() => {
    const webview = webviewRef.current;
    if (activeView !== 'browser' || !webview) return;

    const updateBrowserNavigationState = () => {
      try {
        const currentUrl = webview.getURL();
        saveTemporaryBrowserUrl(currentUrl);
        setAddressValue(currentUrl === 'about:blank' ? '' : currentUrl);
        setCanGoBack(webview.canGoBack());
        setCanGoForward(webview.canGoForward());
      } catch {
        return;
      }
    };

    const navigationEvents = [
      'did-navigate',
      'did-navigate-in-page',
      'did-finish-load',
    ];
    navigationEvents.forEach((eventName) =>
      webview.addEventListener(eventName, updateBrowserNavigationState),
    );
    updateBrowserNavigationState();

    return () =>
      navigationEvents.forEach((eventName) =>
        webview.removeEventListener(eventName, updateBrowserNavigationState),
      );
  }, [activeView, browserUrl]);

  const navigateToBrowserUrl = (nextUrl: string) => {
    setAddressValue(nextUrl);
    setBrowserUrl(nextUrl);
    setActiveView('browser');
  };

  const showDashboard = () => setActiveView('dashboard');
  const goBackInBrowserHistory = () => webviewRef.current?.goBack();
  const goForwardInBrowserHistory = () => webviewRef.current?.goForward();
  const reloadBrowserPage = () => webviewRef.current?.reload();

  return {
    activeView,
    addressValue,
    browserUrl,
    canGoBack,
    canGoForward,
    goBackInBrowserHistory,
    goForwardInBrowserHistory,
    navigateToBrowserUrl,
    reloadBrowserPage,
    showDashboard,
    webviewRef,
  };
}
