const temporaryBrowserUrlStorageKey = 'lamarin-temporary-tab-url';

export function readTemporaryBrowserUrl(): string | null {
  try {
    const savedUrl = window.sessionStorage.getItem(
      temporaryBrowserUrlStorageKey,
    );
    if (!savedUrl) return null;

    const parsedUrl = new URL(savedUrl);
    return ['http:', 'https:'].includes(parsedUrl.protocol)
      ? parsedUrl.toString()
      : null;
  } catch {
    return null;
  }
}

export function saveTemporaryBrowserUrl(browserUrl: string): void {
  try {
    if (browserUrl === 'about:blank') {
      window.sessionStorage.removeItem(temporaryBrowserUrlStorageKey);
    } else {
      window.sessionStorage.setItem(temporaryBrowserUrlStorageKey, browserUrl);
    }
  } catch {
    // Session storage can be unavailable in restricted renderer contexts.
  }
}
