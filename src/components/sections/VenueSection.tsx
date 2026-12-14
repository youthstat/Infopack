import { ChevronLeft, ChevronRight, ExternalLink, Map, MapPin, Maximize2, X } from 'lucide-react';
import { useState } from 'react';
import { BLUESEA_MAPS_URL, VENUE_PHOTOS } from '../../data/infopackData';

export function VenueSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const totalSlides = VENUE_PHOTOS.length;
  const activePhoto = VENUE_PHOTOS[currentSlide];

  const goToSlide = (index: number) => {
    setCurrentSlide((index + totalSlides) % totalSlides);
  };

  return (
    <section
      id="venue"
      className="bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20 flex flex-col gap-10">
        {/* Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4 text-light-on-surface-variant">
          <span className="font-label text-xs tracking-widest uppercase">
            BASE CAMP &nbsp;|&nbsp; THE VENUE
          </span>
          <span className="font-label text-xs tracking-widest uppercase text-light-primary font-semibold">
            PUERTO DE LA CRUZ &nbsp;|&nbsp; 28.4152° N
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              className="relative overflow-hidden rounded-2xl bg-white border border-light-outline-variant shadow-md"
              role="region"
              aria-roledescription="carousel"
              aria-label="BLUESEA Puerto Resort photos"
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
                {VENUE_PHOTOS.map((photo, index) => (
                  <figure key={photo.id} className="w-full shrink-0 relative">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-72 sm:h-80 lg:h-[420px] object-cover bg-light-surface-container"
                    />
                    <figcaption className="bg-white px-5 py-3.5 flex items-center justify-between gap-3 border-t border-light-outline-variant">
                      <div className="flex items-center gap-3">
                        <span className="font-label text-xs uppercase tracking-wider text-light-secondary font-semibold">
                          {photo.category}
                        </span>
                        <span className="font-label text-sm font-semibold text-light-on-surface">
                          {photo.caption}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-light-on-surface-variant">
                        {index + 1} / {totalSlides}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={() => goToSlide(currentSlide - 1)}
                aria-label="Previous venue photo"
                className="absolute left-3 top-36 sm:top-40 lg:top-48 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-light-on-surface shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => goToSlide(currentSlide + 1)}
                aria-label="Next venue photo"
                className="absolute right-3 top-36 sm:top-40 lg:top-48 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-light-on-surface shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Expand Photo Button */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="View larger venue photo"
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-dark-surface/80 backdrop-blur-sm px-2.5 py-1.5 text-white font-label text-xs font-semibold hover:bg-dark-surface transition-colors cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div
              className="grid grid-cols-5 gap-2"
              role="tablist"
              aria-label="Choose venue photo"
            >
              {VENUE_PHOTOS.map((photo, index) => {
                const isSelected = index === currentSlide;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show ${photo.caption}`}
                    onClick={() => goToSlide(index)}
                    className={`overflow-hidden rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-light-primary opacity-100 scale-[1.02]'
                        : 'border-light-outline-variant opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-14 object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-display font-extrabold text-3xl md:text-[42px] md:leading-[46px] text-light-on-surface uppercase leading-none text-balance">
              Your Base: <span className="text-light-primary">BLUESEA</span> Puerto Resort.
            </h2>
            <p className="font-body text-[17px] leading-7 text-light-on-surface-variant text-pretty">
              A 4-star resort in Puerto de la Cruz, designed for rest and focus. We&apos;ll have
              spaces for workshops, quiet reflection, and group discussions.
            </p>
            <p className="font-body text-[15px] text-light-on-surface flex items-start gap-2.5 border-y border-light-outline-variant py-4">
              <MapPin className="h-5 w-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <span>C. Aceviño, 8-10, 38400 Puerto de la Cruz, Santa Cruz de Tenerife, Spain.</span>
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://www.blueseahotels.com/hoteles/tenerife/puerto-de-la-cruz/bluesea-puerto-resort/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3.5 text-white font-label text-sm font-semibold transition-transform duration-200 hover:scale-[1.02] hover:bg-light-primary-container whitespace-nowrap"
              >
                <span>Official Website</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BLUESEA_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-primary bg-white px-6 py-3.5 text-light-primary font-label text-sm font-semibold transition-colors duration-200 hover:bg-light-surface-container whitespace-nowrap"
              >
                <Map className="h-4 w-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Venue Photos */}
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
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-6 py-4 flex items-center justify-between gap-4 border-t border-dark-outline-variant">
              <div>
                <p className="font-label text-xs uppercase tracking-wider text-ochre">
                  {activePhoto.category}
                </p>
                <p className="font-title text-base font-bold text-white">{activePhoto.caption}</p>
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
