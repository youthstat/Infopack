import { ChevronLeft, ChevronRight, Compass, MapPin } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, EXPLORE_SPOTS } from '../../data/infopackData';

const MAP_PINS = [
  {
    cityId: 'buenavista',
    label: 'Buenavista del Norte',
    pinXPercent: 10.2,
    pinYPercent: 31.0,
    tooltipPosClass: 'left-0 top-full mt-1.5',
    defaultSpotId: 'buenavista',
  },
  {
    cityId: 'puerto-de-la-cruz',
    label: 'Puerto de la Cruz',
    pinXPercent: 53.6,
    pinYPercent: 19.6,
    tooltipPosClass: 'left-1/2 -translate-x-1/2 bottom-full mb-1.5',
    defaultSpotId: 'playa-jardin',
  },
  {
    cityId: 'teide',
    label: 'Mount Teide',
    pinXPercent: 54.8,
    pinYPercent: 31.2,
    tooltipPosClass: 'left-1/2 -translate-x-1/2 top-full mt-1.5',
    defaultSpotId: 'teide',
  },
  {
    cityId: 'santa-cruz',
    label: 'Santa Cruz de Tenerife',
    pinXPercent: 86.5,
    pinYPercent: 18.8,
    tooltipPosClass: 'right-0 top-full mt-1.5',
    defaultSpotId: 'santa-cruz',
  },
  {
    cityId: 'arco-de-tajao',
    label: 'Arco de Tajao',
    pinXPercent: 57.5,
    pinYPercent: 69.5,
    tooltipPosClass: 'left-1/2 -translate-x-1/2 top-full mt-1.5',
    defaultSpotId: 'arco-de-tajao',
  },
  {
    cityId: 'los-cristianos',
    label: 'Los Cristianos',
    pinXPercent: 22.0,
    pinYPercent: 82.0,
    tooltipPosClass: 'left-0 bottom-full mb-1.5',
    defaultSpotId: 'los-cristianos',
  },
] as const;

export function ExploreTenerifeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSpot = EXPLORE_SPOTS[activeIndex] ?? EXPLORE_SPOTS[0];

  const goTo = (nextIndex: number) => {
    setActiveIndex((nextIndex + EXPLORE_SPOTS.length) % EXPLORE_SPOTS.length);
  };

  const selectByCity = (cityId: string, fallbackSpotId: string) => {
    const currentMatchesCity = activeSpot.cityId === cityId;
    if (currentMatchesCity) {
      const citySpots = EXPLORE_SPOTS.filter((s) => s.cityId === cityId);
      if (citySpots.length > 1) {
        const pos = citySpots.findIndex((s) => s.id === activeSpot.id);
        const nextSpot = citySpots[(pos + 1) % citySpots.length];
        const idx = EXPLORE_SPOTS.findIndex((s) => s.id === nextSpot.id);
        if (idx >= 0) {
          setActiveIndex(idx);
          return;
        }
      }
    }
    const targetIdx = EXPLORE_SPOTS.findIndex((s) => s.id === fallbackSpotId);
    if (targetIdx >= 0) setActiveIndex(targetIdx);
  };

  return (
    <section
      id="explore"
      className="bg-light-surface-container-low border-y border-light-outline-variant text-light-on-surface"
    >
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-2.5 text-light-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            EXTRA DAYS &nbsp;|&nbsp; EXPLORE TENERIFE
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-light-secondary font-semibold whitespace-nowrap">
            19 FEB FREE DAY · 2–3 EXTRA DAYS &nbsp;|&nbsp; SELF-FUNDED
          </span>
        </div>

        {/* Section Heading */}
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-5">
            <h2 className="poster-section-title text-light-on-surface uppercase leading-none text-balance">
              FREE DAYS
              <br />
              <span className="text-light-primary">ON THE ISLAND</span>
            </h2>
          </div>
          <div className="col-span-7">
            <p className="font-body text-[0.875rem] leading-snug text-light-on-surface-variant text-pretty">
              <strong>19 Feb 2027 is reserved as a free day</strong>. As the project schedule does not
              include organized excursions or group tours, we warmly recommend arriving or departing
              with <strong>2–3 extra days</strong> to enjoy sightseeing around Tenerife, including{' '}
              <strong>Buenavista del Norte</strong>, <strong>Los Cristianos</strong>, and{' '}
              <strong>Santa Cruz de Tenerife</strong>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Active Location Showcase */}
          <div className="col-span-6 flex flex-col">
            <article className="h-full rounded-xl overflow-hidden bg-white border border-light-outline-variant shadow-md flex flex-col">
              <div className="relative h-[19.5rem] bg-dark-surface overflow-hidden shrink-0">
                <img
                  src={activeSpot.image}
                  alt={activeSpot.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-label text-[0.625rem] font-bold uppercase tracking-wider shadow ${
                      activeSpot.category === 'Recommended Stay'
                        ? 'bg-ochre text-obsidian'
                        : activeSpot.category === 'Host Town'
                          ? 'bg-terracotta text-white'
                          : 'bg-light-primary text-white'
                    }`}
                  >
                    {activeSpot.category}
                  </span>
                </div>

                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex - 1)}
                    aria-label="Previous Tenerife destination"
                    className="h-7 w-7 inline-flex items-center justify-center rounded-full bg-white/95 text-light-on-surface shadow hover:scale-105 transition-transform cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1)}
                    aria-label="Next Tenerife destination"
                    className="h-7 w-7 inline-flex items-center justify-center rounded-full bg-white/95 text-light-on-surface shadow hover:scale-105 transition-transform cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-mono text-[0.625rem] font-bold uppercase tracking-wider text-ochre">
                      {activeSpot.cityLabel}
                    </p>
                    <h3 className="font-title text-lg font-bold text-white leading-tight mt-0.5">
                      {activeSpot.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[0.6875rem] font-bold text-white/90 bg-black/55 px-2 py-0.5 rounded shrink-0">
                    {activeIndex + 1} / {EXPLORE_SPOTS.length}
                  </span>
                </div>
              </div>

              <div className="px-4 py-3.5 flex-1 flex flex-col justify-center gap-1 border-t border-light-outline-variant">
                <p className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-light-secondary">
                  {activeSpot.shortNote}
                </p>
                <p className="font-body text-xs leading-snug text-light-on-surface-variant">
                  {activeSpot.description}
                </p>
              </div>
            </article>
          </div>

          {/* Right Column: Interactive Island Map Pinpointing Selected Place */}
          <div className="col-span-6 rounded-xl bg-dark-surface text-dark-on-surface border border-dark-outline-variant p-4 shadow-md flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Compass className="h-3.5 w-3.5 text-ochre shrink-0" aria-hidden="true" />
                <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-white truncate">
                  Island Location Map · Tap a Pin
                </span>
              </div>
              <span className="font-mono text-[0.6875rem] font-bold text-ochre truncate">
                {activeSpot.name}
              </span>
            </div>

            <div className="relative w-full py-1">
              <img
                src={ASSETS.tenerifeMap}
                alt="Map of Tenerife island showing Santa Cruz de Tenerife, Buenavista del Norte, Los Cristianos, Mount Teide, Arco de Tajao, and Puerto de la Cruz"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block select-none drop-shadow-[0_18px_32px_rgba(0,0,0,0.6)]"
              />

              {MAP_PINS.map((pin) => {
                const isCityActive = activeSpot.cityId === pin.cityId;
                return (
                  <button
                    key={pin.cityId}
                    type="button"
                    onClick={() => selectByCity(pin.cityId, pin.defaultSpotId)}
                    aria-label={`Locate ${pin.label} on Tenerife map`}
                    aria-pressed={isCityActive}
                    style={{
                      left: `${pin.pinXPercent}%`,
                      top: `${pin.pinYPercent}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none ${
                      isCityActive ? 'z-20' : 'z-10'
                    }`}
                  >
                    {isCityActive && (
                      <span className="absolute -inset-2.5 rounded-full border-2 border-ochre bg-ochre/25 animate-ping" />
                    )}
                    <span
                      className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                        isCityActive
                          ? 'border-white bg-terracotta text-white scale-125 shadow-[0_0_20px_rgba(200,85,61,0.95)]'
                          : 'border-white/80 bg-obsidian/80 text-ochre hover:scale-115 hover:border-ochre'
                      }`}
                    >
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                    </span>

                    <span
                      className={`absolute whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[0.625rem] font-bold shadow-lg transition-all ${
                        pin.tooltipPosClass
                      } ${
                        isCityActive
                          ? 'bg-ochre text-obsidian border border-white/40'
                          : 'bg-obsidian/90 text-white/85 border border-dark-outline-variant hover:text-ochre'
                      }`}
                    >
                      {isCityActive && pin.cityId === 'puerto-de-la-cruz'
                        ? activeSpot.name
                        : pin.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Recommended Base Towns Quick Pills */}
            <div className="border-t border-dark-outline-variant pt-3 flex flex-col gap-2">
              <span className="font-label text-[0.625rem] font-semibold uppercase tracking-widest text-ochre">
                Recommended Towns to Stay on Extra Days
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    id: 'buenavista',
                    name: 'Buenavista del Norte',
                    focus: 'Volcanic cliffs & nature',
                  },
                  {
                    id: 'los-cristianos',
                    name: 'Los Cristianos',
                    focus: 'Sandy beaches & sun',
                  },
                  {
                    id: 'santa-cruz',
                    name: 'Santa Cruz',
                    focus: 'Capital & culture',
                  },
                ].map((town) => {
                  const idx = EXPLORE_SPOTS.findIndex((s) => s.id === town.id);
                  const isTownActive = activeSpot.id === town.id;
                  return (
                    <button
                      key={town.id}
                      type="button"
                      onClick={() => idx >= 0 && setActiveIndex(idx)}
                      className={`text-left rounded-lg border px-2.5 py-1.5 transition-colors cursor-pointer ${
                        isTownActive
                          ? 'border-ochre bg-ochre/15'
                          : 'border-dark-outline-variant bg-dark-surface-container hover:border-white/35'
                      }`}
                    >
                      <p className="font-title text-[0.6875rem] font-bold text-white leading-tight truncate">
                        {town.name}
                      </p>
                      <p className="font-body text-[0.625rem] text-dark-on-surface-variant leading-tight mt-0.5 truncate">
                        {town.focus}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Single Expanding Horizontal Line Beneath Showcase & Map */}
        <div
          className="flex items-stretch gap-1.5 w-full h-[6.5rem]"
          role="tablist"
          aria-label="Tenerife extra-day destinations"
        >
          {EXPLORE_SPOTS.map((spot, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={spot.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(index)}
                className={`group relative min-w-0 rounded-lg overflow-hidden border-2 transition-all duration-300 ease-out cursor-pointer text-left ${
                  isSelected
                    ? 'flex-[3] border-light-secondary shadow-md'
                    : 'flex-1 hover:flex-[2.2] border-light-outline-variant opacity-80 hover:opacity-100 hover:border-light-primary/60'
                }`}
              >
                <img
                  src={spot.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                    isSelected
                      ? 'bg-gradient-to-t from-black/85 via-black/25 to-transparent'
                      : 'bg-gradient-to-t from-black/80 via-black/30 to-black/15 group-hover:via-black/20'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 p-2 flex flex-col justify-end">
                  {isSelected && (
                    <span className="font-mono text-[0.5625rem] font-bold uppercase tracking-wider text-ochre leading-none mb-0.5 truncate">
                      {spot.shortNote}
                    </span>
                  )}
                  <span className="font-label text-[0.6875rem] font-bold text-white leading-tight truncate">
                    {spot.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
