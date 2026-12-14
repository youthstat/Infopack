import { Download, Maximize2, Minimize2, Share, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { usePWAInstall } from '../../hooks/usePWAInstall';

export function PWAInstallButton() {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isFullscreenSupported,
    isFullscreen,
    install,
    toggleFullscreen,
  } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleAction = async () => {
    if (isFullscreenSupported) {
      await toggleFullscreen();
      if (!document.fullscreenElement) {
        // If browser blocked fullscreen (e.g., in-app webview/iframe), fall back to app install guide
        if (isInstallable) {
          await install();
        } else {
          setShowGuide(true);
        }
      }
      return;
    }

    if (isInstallable) {
      await install();
      return;
    }

    setShowGuide(true);
  };

  return (
    <>
      <div className="md:hidden flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleAction}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen or app mode'}
          className="inline-flex items-center gap-1 rounded-full border border-ochre/45 bg-dark-surface-container px-2.5 py-1 text-[0.75rem] font-label font-semibold text-ochre hover:bg-dark-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Exit Full</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Full View</span>
            </>
          )}
        </button>

        {isInstallable && (
          <button
            type="button"
            onClick={install}
            aria-label="Add to Home Screen"
            className="inline-flex items-center justify-center rounded-full border border-dark-outline-variant bg-dark-surface-container p-1.5 text-dark-on-surface hover:text-ochre transition-colors cursor-pointer"
          >
            <Download className="h-3 w-3" aria-hidden="true" />
          </button>
        )}
      </div>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-guide-title"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-dark-outline-variant bg-dark-surface-container p-5 text-dark-on-surface shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 text-ochre">
                  <Smartphone className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 id="pwa-guide-title" className="font-display text-lg font-bold leading-tight">
                    Open Without Browser Bars
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close guide"
                  className="rounded-lg p-1 text-dark-on-surface-variant hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-2 font-body text-xs leading-relaxed text-dark-on-surface-variant">
                Mobile browsers and in-app viewers (like Telegram or Instagram) lock their top URL bar and bottom toolbar until you open the page as a Home Screen app:
              </p>

              <ol className="mt-3 space-y-2 font-body text-xs text-dark-on-surface">
                <li className="rounded-lg bg-dark-surface px-3 py-2 border border-dark-outline-variant/60">
                  <span className="font-semibold text-ochre">1.</span> If you opened this inside Telegram, Viber, or Instagram, tap{' '}
                  <span className="font-semibold text-white">⋯ / Menu</span> and choose{' '}
                  <span className="font-semibold text-white">
                    {isIOS ? 'Open in Safari' : 'Open in Chrome'}
                  </span>
                  .
                </li>
                <li className="rounded-lg bg-dark-surface px-3 py-2 border border-dark-outline-variant/60">
                  <span className="font-semibold text-ochre">2.</span>{' '}
                  {isIOS ? (
                    <>
                      In Safari, tap <Share className="inline h-3.5 w-3.5 text-ochre mx-0.5" aria-hidden="true" />{' '}
                      <span className="font-semibold text-white">Share</span> and select{' '}
                      <span className="font-semibold text-white">Add to Home Screen</span>.
                    </>
                  ) : (
                    <>
                      In Chrome, tap <span className="font-semibold text-white">⋮ Menu</span> and select{' '}
                      <span className="font-semibold text-white">Install app</span> or{' '}
                      <span className="font-semibold text-white">Add to Home screen</span>.
                    </>
                  )}
                </li>
                <li className="rounded-lg bg-dark-surface px-3 py-2 border border-dark-outline-variant/60">
                  <span className="font-semibold text-ochre">3.</span> Launch{' '}
                  <span className="font-semibold text-white">Empower 2027</span> from your Home Screen — it opens full-screen with zero browser bars.
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-4 w-full rounded-xl bg-ochre py-2.5 font-label text-xs font-bold uppercase tracking-wider text-obsidian hover:opacity-95 transition-opacity cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
