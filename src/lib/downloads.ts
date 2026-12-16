// What can be installed right now, from public/downloads.json. The Chappi platform's release
// script writes the Android entry; the web entry is set once the web app is live. Either may be
// null while it is not ready, and the page says so instead of linking to nothing.
export interface AndroidBuild {
  version: string;
  url: string;
  sha256: string;
  sizeBytes: number;
  playStoreUrl?: string | null;
}

export interface Downloads {
  android: AndroidBuild | null;
  web: { url: string } | null;
}

export function readDownloads(raw: unknown): Downloads {
  const value = (raw ?? {}) as Partial<Downloads>;
  const android = value.android;
  const web = value.web;
  const validAndroid =
    android &&
    typeof android.version === 'string' &&
    typeof android.url === 'string' &&
    android.url.startsWith('https://') &&
    /^[0-9a-f]{64}$/.test(android.sha256) &&
    Number.isFinite(android.sizeBytes)
      ? android
      : null;
  const validWeb = web && typeof web.url === 'string' && (web.url.startsWith('https://') || web.url.startsWith('/')) ? web : null;
  return { android: validAndroid, web: validWeb };
}

export function megabytes(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

export function isIphone(userAgent: string): boolean {
  return /iPhone|iPad|iPod/.test(userAgent);
}
