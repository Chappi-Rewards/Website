import { useEffect, useState, type ReactNode } from 'react';
import { isIphone, megabytes, readDownloads, type Downloads } from './lib/downloads';

// This page sits one folder down (/download/), so site files are one level up.
const up = (path: string) => `../${path}`;

function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="mt-6 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[16px] leading-6 text-ink">
          <span className="pill h-7 w-7 shrink-0 bg-blue-tint text-[14px] text-blue-deep">{i + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Android({ build }: { build: Downloads['android'] }) {
  return (
    <section id="android" className="rounded-lg bg-white p-7 shadow-card md:p-9">
      <h2 className="stack text-[34px] text-blue-deep">Android</h2>
      {build ? (
        <>
          <p className="mt-3 text-[16px] leading-6 text-muted">
            Version {build.version}, {megabytes(build.sizeBytes)}. Install it straight from here while Chappi makes its way to Google Play.
          </p>
          <a href={build.url} className="btn-blue mt-6 w-full sm:w-auto" download>
            Download for Android
          </a>
          <Steps
            items={[
              'Tap Download for Android and wait for the file to finish.',
              'Open the file. If Android asks, allow your browser to install apps.',
              'Tap Install, then open Chappi and sign in with your phone number.',
            ]}
          />
          <p className="mt-6 rounded-md bg-cream p-4 text-[15px] leading-6 text-ink">
            Android may warn you that the app comes from outside Google Play. That is expected here. Only ever install Chappi from chappi.store, and never from a link someone sends you.
          </p>
          <details className="mt-5 text-[14px] leading-6 text-muted">
            <summary className="cursor-pointer font-bold text-blue-deep">Check the file</summary>
            <p className="mt-2">The SHA-256 fingerprint of this download is:</p>
            <code className="mt-2 block break-all rounded-sm bg-blue-tint p-3 font-mono text-[13px] text-ink">{build.sha256}</code>
          </details>
          {build.playStoreUrl ? (
            <p className="mt-5 text-[15px]">
              Chappi is now on Google Play too.{' '}
              <a href={build.playStoreUrl} className="font-bold text-blue underline decoration-2 underline-offset-4">Get it there</a> to receive updates automatically.
            </p>
          ) : null}
        </>
      ) : (
        <p className="mt-3 text-[16px] leading-6 text-muted">The Android download opens here soon.</p>
      )}
    </section>
  );
}

function Iphone({ web }: { web: Downloads['web'] }) {
  return (
    <section id="iphone" className="rounded-lg bg-white p-7 shadow-card md:p-9">
      <h2 className="stack text-[34px] text-blue-deep">iPhone</h2>
      {web ? (
        <>
          <p className="mt-3 text-[16px] leading-6 text-muted">
            Use Chappi in Safari and keep it on your Home Screen like any app while it makes its way to the App Store.
          </p>
          <a href={web.url} className="btn-blue mt-6 w-full sm:w-auto">
            Open Chappi
          </a>
          <Steps
            items={[
              'Tap Open Chappi in Safari.',
              'Tap the Share button, then Add to Home Screen.',
              'Open Chappi from your Home Screen and sign in with your phone number.',
            ]}
          />
          <p className="mt-6 rounded-md bg-cream p-4 text-[15px] leading-6 text-ink">
            Notifications reach you once Chappi is on your Home Screen. At the till, scan the sale QR, or ask the cashier to send a code to your phone.
          </p>
        </>
      ) : (
        <p className="mt-3 text-[16px] leading-6 text-muted">Chappi for iPhone opens here soon, right in your browser.</p>
      )}
    </section>
  );
}

export function DownloadPage() {
  const [downloads, setDownloads] = useState<Downloads | null>(null);
  const [failed, setFailed] = useState(false);
  const iphoneFirst = isIphone(navigator.userAgent);

  useEffect(() => {
    fetch(up('downloads.json'), { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((raw) => setDownloads(readDownloads(raw)))
      .catch(() => setFailed(true));
  }, []);

  const cards = downloads
    ? [<Android key="android" build={downloads.android} />, <Iphone key="iphone" web={downloads.web} />]
    : [];
  if (iphoneFirst) cards.reverse();

  return (
    <>
      <header className="border-b border-line/70 bg-white">
        <nav className="mx-auto flex h-[72px] max-w-3xl items-center justify-between px-5" aria-label="Main">
          <a href={up('')} aria-label="Chappi home">
            <img src={up('brand/chappi-logo-blue.png')} alt="Chappi" className="h-8 w-auto" />
          </a>
          <a href={up('')} className="font-bold text-ink/80 hover:text-blue">Back to chappi.store</a>
        </nav>
      </header>
      <main id="main" className="bg-blue-tint">
        <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
          <h1 className="stack text-[52px] text-blue-deep md:text-[68px]">Get Chappi</h1>
          <p className="mt-5 max-w-xl text-[17px] leading-7 text-ink">
            Chappi is on its way to Google Play and the App Store. Until then, install it from here and start earning at the next shop you visit. When the store versions arrive, sign in with the same phone number and your points come with you.
          </p>
          <div className="mt-10 space-y-6" aria-live="polite">
            {failed ? (
              <p className="rounded-lg bg-white p-7 text-[16px] text-ink shadow-card">
                We could not load the downloads just now. Refresh the page to try again.
              </p>
            ) : downloads ? (
              cards
            ) : (
              <p className="text-[16px] text-muted">Loading downloads.</p>
            )}
          </div>
        </div>
      </main>
      <footer className="bg-ink py-10 text-[14px] text-white/80">
        <p className="mx-auto max-w-3xl px-5">Chappi Retail Limited, a Ladja and Partners company.</p>
      </footer>
    </>
  );
}
