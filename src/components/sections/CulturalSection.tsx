import { Camera, Flame, Gift, Info, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SOUVENIR_EXAMPLES } from '../../data/infopackData';

export function CulturalSection() {
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    if (!infoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInfoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [infoOpen]);

  return (
    <section id="cultural" className="bg-light-surface">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-2.5 text-light-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            CULTURAL EXCHANGE &nbsp;|&nbsp; EVENINGS
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-light-secondary font-semibold whitespace-nowrap">
            BRING YOUR FLAG &nbsp;|&nbsp; SOUVENIR SWAP
          </span>
        </div>

        {/* Top Row: Cultural Evenings + Placeholder Card */}
        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-5 flex flex-col gap-3.5">
            <h2 className="poster-section-title text-light-on-surface uppercase text-balance">
              CULTURAL
              <br />
              <span className="text-light-secondary">NIGHTS &amp; SWAP</span>
            </h2>
            <p className="font-body text-[0.9375rem] leading-snug text-light-on-surface-variant text-pretty">
              Evenings are for sharing who we are beyond work: stories, music, traditions, and a
              warm souvenir exchange between all six countries.
            </p>

            <article className="border-t-2 border-light-primary pt-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-light-primary">
                  <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-widest">
                    Cultural Evenings
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setInfoOpen(true)}
                  aria-label="More details about Cultural Evenings"
                  title="More details"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-light-primary/35 bg-white text-light-primary hover:bg-light-primary hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <Info className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
              <h3 className="font-title text-base font-bold text-light-on-surface">
                Share Your Heritage
              </h3>
              <p className="font-body text-[0.8125rem] leading-snug text-light-on-surface-variant">
                Present your country interactively through traditional songs, dances, customs,
                national attire, and local food tastings. Bring your national flag and let others
                truly feel your culture&apos;s atmosphere.
              </p>
            </article>
          </div>

          <div className="col-span-7">
            <div className="rounded-xl border-2 border-dashed border-light-outline-variant bg-light-surface-container-low/75 h-[17rem] px-5 py-6 flex flex-col items-center justify-center text-center gap-3">
              <div className="h-11 w-11 rounded-full bg-white border border-light-outline-variant flex items-center justify-center text-light-secondary shadow-sm">
                <Camera className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-title text-lg font-bold text-light-on-surface max-w-md leading-snug">
                Дівчата, якщо у вас є фото, надішліть, будь ласка, у мене 0. Дякую
              </p>
              <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-widest text-light-on-surface-variant">
                Cultural Evening Photo Placeholder
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Horizontal Line: Bring Something to Swap + 6 Souvenir Stickers in One Row */}
        <article className="border-t-2 border-light-secondary pt-5 flex flex-col gap-4">
          <div className="flex flex-row items-end justify-between gap-4">
            <div className="flex flex-col gap-1 shrink-0">
              <div className="flex items-center gap-1.5 text-light-secondary">
                <Gift className="h-4 w-4" aria-hidden="true" />
                <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-widest">
                  Souvenir Exchange
                </span>
              </div>
              <h3 className="font-title text-lg font-bold text-light-on-surface">
                Bring Something to Swap
              </h3>
            </div>
            <p className="font-body text-[0.8125rem] leading-snug text-light-on-surface-variant max-w-[54%] md:max-w-xl text-right">
              We will host a friendly souvenir exchange during the week. Pack small, meaningful
              keepsakes from your home country to trade with fellow youth workers.
            </p>
          </div>

          <div className="grid grid-cols-6 gap-3 items-end pt-0.5">
            {SOUVENIR_EXAMPLES.map((item) => (
              <div key={item.code} className="flex flex-col items-center text-center gap-1.5">
                <div className="h-20 w-full flex items-center justify-center p-0.5">
                  <img
                    src={item.image}
                    alt={`${item.country} souvenir examples: ${item.label}`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain drop-shadow-sm hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-[0.6875rem] font-bold uppercase tracking-wider text-light-primary">
                    {item.country}
                  </span>
                  <span className="font-body text-[0.6875rem] text-light-on-surface-variant leading-tight">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* Cultural Evening Details Modal */}
      {infoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cultural-info-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setInfoOpen(false)}
        >
          <div
            className="relative max-w-xl w-full rounded-2xl bg-light-surface text-light-on-surface border border-light-outline-variant shadow-2xl p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-light-primary text-white flex items-center justify-center shrink-0">
                  <Flame className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-label text-[0.625rem] font-semibold uppercase tracking-widest text-light-secondary">
                    Cultural Exchange Guide
                  </span>
                  <h3
                    id="cultural-info-title"
                    className="font-title text-lg font-bold text-light-on-surface"
                  >
                    About the Cultural Evenings
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                aria-label="Close cultural evening details"
                className="h-8 w-8 inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-white text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 font-body text-[0.875rem] leading-snug text-light-on-surface-variant">
              <p>
                A Cultural Evening is an opportunity to present your country and share its culture,
                traditions, and national heritage with fellow participants.
              </p>
              <p>
                Each national team can showcase the most interesting sides of its culture in a
                creative and interactive way: traditional songs and dances, national attire, stories
                about customs, holidays, and history, as well as tasting traditional food and
                drinks.
              </p>
              <p>
                You can use music, videos, photos, national symbols, traditional objects, and other
                creative elements to make your presentation engaging and memorable.
              </p>
              <div className="rounded-xl bg-white border border-light-outline-variant px-3.5 py-2.5 text-xs text-light-on-surface">
                <span className="font-semibold text-light-primary">Main idea: </span>
                Not just to talk about your country, but to give others a chance to feel its
                atmosphere, understand your culture better, and discover something new.
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="rounded-full bg-light-primary px-4 py-2 text-white font-label text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
