import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Gift,
  Info,
  Maximize2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CULTURAL_PHOTOS, SOUVENIR_EXAMPLES } from '../../data/infopackData';

export function CulturalSection() {
  const [infoOpen, setInfoOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const totalSlides = CULTURAL_PHOTOS.length;
  const activePhoto = CULTURAL_PHOTOS[currentSlide];

  const goToSlide = (index: number) => {
    setCurrentSlide((index + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (!infoOpen && !lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInfoOpen(false);
        setLightboxOpen(false);
      } else if (lightboxOpen && e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      } else if (lightboxOpen && e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [infoOpen, lightboxOpen, totalSlides]);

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

        {/* Top Row: Cultural Evenings + Interactive Photo Slideshow */}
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

          <div className="col-span-7 flex flex-col gap-2">
            <div
              className="relative overflow-hidden rounded-xl bg-white border border-light-outline-variant shadow-md"
              role="region"
              aria-roledescription="carousel"
              aria-label="Cultural Evening photos"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
                if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
              }}
            >
              <div
                className="flex transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {CULTURAL_PHOTOS.map((photo, index) => (
                  <figure key={photo.id} className="w-full shrink-0 relative">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-[21rem] object-contain bg-dark-surface"
                    />
                    <figcaption className="bg-white px-4 py-2 flex items-center justify-between gap-2 border-t border-light-outline-variant">
                      <span className="font-label text-xs font-semibold text-light-on-surface truncate">
                        {photo.caption}
                      </span>
                      <span className="font-mono text-[0.6875rem] text-light-on-surface-variant shrink-0">
                        {index + 1} / {totalSlides}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <button
                type="button"
                onClick={() => goToSlide(currentSlide - 1)}
                aria-label="Previous cultural photo"
                className="absolute left-2.5 top-[10.5rem] -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-light-on-surface shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => goToSlide(currentSlide + 1)}
                aria-label="Next cultural photo"
                className="absolute right-2.5 top-[10.5rem] -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-light-on-surface shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="View larger cultural evening photo"
                className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-dark-surface/80 backdrop-blur-sm px-2 py-1 text-white font-label text-[0.6875rem] font-semibold hover:bg-dark-surface transition-colors cursor-pointer"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div
              className="grid grid-cols-4 gap-1.5"
              role="tablist"
              aria-label="Choose cultural evening photo"
            >
              {CULTURAL_PHOTOS.map((photo, index) => {
                const isSelected = index === currentSlide;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show ${photo.caption}`}
                    onClick={() => goToSlide(index)}
                    className={`overflow-hidden rounded-md border-2 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-light-secondary opacity-100 scale-[1.02]'
                        : 'border-light-outline-variant opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-12 object-contain bg-dark-surface"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Horizontal Line: Bring Something to Swap + 6 Souvenir Stickers Only */}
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

          <div className="grid grid-cols-6 gap-3 items-center pt-0.5">
            {SOUVENIR_EXAMPLES.map((item) => (
              <div key={item.code} className="h-24 w-full flex items-center justify-center p-1">
                <img
                  src={item.image}
                  alt={`${item.country} souvenir examples: ${item.label}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain drop-shadow-sm hover:scale-105 transition-transform duration-200"
                />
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

      {/* Cultural Evening Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-dark-surface rounded-2xl overflow-hidden border border-dark-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-6 py-4 flex items-center justify-between gap-4 border-t border-dark-outline-variant">
              <div>
                <p className="font-label text-xs uppercase tracking-wider text-ochre">
                  Cultural Evenings
                </p>
                <p className="font-title text-base font-bold text-white">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goToSlide(currentSlide - 1)}
                  aria-label="Previous photo"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-dark-surface-container text-white hover:bg-dark-surface-container-high cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(currentSlide + 1)}
                  aria-label="Next photo"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-dark-surface-container text-white hover:bg-dark-surface-container-high cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close gallery"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-md bg-terracotta text-white hover:bg-light-secondary cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
