import {
  Bus,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Plane,
} from 'lucide-react';
import { useState } from 'react';
import {
  AIRPORT_ROUTES,
  ASSETS,
  LA_PAZ_MAPS_URL,
  PARTICIPANT_COUNTRIES,
  PUERTO_BASE_COORDS,
} from '../../data/infopackData';
import type { AirportId } from '../../types/infopack';

export function TravelMapSection() {
  const [selectedAirport, setSelectedAirport] = useState<AirportId | null>('TFN');

  const activeRoute = selectedAirport ? AIRPORT_ROUTES[selectedAirport] : null;

  return (
    <section id="travel" className="bg-dark-surface text-dark-on-surface">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-6">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-dark-outline-variant pb-2.5 text-dark-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-ochre font-semibold whitespace-nowrap">
            TRANSIT LOG &nbsp;|&nbsp; TRAVEL LOGISTICS &amp; TRANSFER
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            TFS &nbsp;|&nbsp; TFN &nbsp;|&nbsp; LA PAZ STOP
          </span>
        </div>

        <div className="grid grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Transfer Notice & Airport Selector */}
          <div className="col-span-5 flex flex-col gap-3.5">
            <h2 className="poster-section-title text-dark-on-surface uppercase text-balance">
              ARRIVING
              <br />
              <span className="text-terracotta">IN TENERIFE</span>
            </h2>

            <div className="border-l-2 border-terracotta pl-3 py-0.5">
              <p className="font-title text-sm font-bold text-dark-secondary">
                No organized transfer
              </p>
              <p className="font-body text-[0.8125rem] text-dark-on-surface/90 mt-0.5 leading-snug">
                Participants travel independently by public TITSA bus directly to{' '}
                <strong className="text-white">&quot;La Paz&quot;</strong> stop in Puerto de la
                Cruz, just a few minutes walk from the hotel.
              </p>
            </div>

            <p className="font-body text-[0.8125rem] leading-snug text-dark-on-surface-variant text-pretty">
              Tenerife has two airports (<strong>TFN</strong> &amp; <strong>TFS</strong>). Select
              your arrival airport below or click on the map for direct bus lines, schedules, and
              fare details.
            </p>

            {/* Interactive Two-Airport Selector Buttons */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-ochre">
                Select Your Arrival Airport to Locate on Map
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(['TFN', 'TFS'] as const).map((code) => {
                  const airport = AIRPORT_ROUTES[code];
                  const isSelected = selectedAirport === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setSelectedAirport(code)}
                      aria-pressed={isSelected}
                      className={`text-left rounded-lg p-2.5 border transition-all duration-200 cursor-pointer flex flex-col gap-1 ${
                        isSelected
                          ? code === 'TFN'
                            ? 'bg-ochre/15 border-ochre ring-2 ring-ochre/30'
                            : 'bg-sky-500/15 border-sky-400 ring-2 ring-sky-400/30'
                          : 'bg-dark-surface-container border-dark-outline-variant hover:border-white/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`font-mono text-xs font-bold ${
                            code === 'TFN' ? 'text-ochre' : 'text-sky-300'
                          }`}
                        >
                          {airport.code}
                        </span>
                        <Plane
                          className={`h-3.5 w-3.5 ${
                            code === 'TFN' ? 'text-ochre' : 'text-sky-300'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-title text-xs font-bold text-white leading-snug">
                        {airport.name}
                      </p>
                      <p className="font-body text-[0.6875rem] text-dark-on-surface-variant leading-tight">
                        {airport.busLine} · {airport.duration}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Airport Route Steps Card */}
            {activeRoute && (
              <div
                aria-live="polite"
                className="rounded-lg border border-dark-outline-variant bg-dark-surface-container p-3.5 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-1.5 border-b border-dark-outline-variant pb-2">
                  <div>
                    <span
                      className={`font-mono text-[0.6875rem] font-bold uppercase ${
                        activeRoute.code === 'TFN' ? 'text-ochre' : 'text-sky-300'
                      }`}
                    >
                      {activeRoute.code} · {activeRoute.busColor}
                    </span>
                    <h3 className="font-title text-sm font-bold text-white mt-0.5 leading-tight">
                      {activeRoute.localName}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[0.6875rem]">
                  <div className="flex items-center gap-1.5 text-dark-on-surface">
                    <Bus className="h-3.5 w-3.5 text-ochre shrink-0" aria-hidden="true" />
                    <span className="truncate">{activeRoute.busLine}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-dark-on-surface">
                    <Clock className="h-3.5 w-3.5 text-ochre shrink-0" aria-hidden="true" />
                    <span className="truncate">{activeRoute.duration}</span>
                  </div>
                </div>

                <p className="hidden md:block font-body text-xs text-dark-on-surface-variant leading-snug">
                  {activeRoute.summary}
                </p>

                <ol className="flex flex-col gap-1.5 pt-0.5">
                  {activeRoute.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-2 text-[0.6875rem] text-dark-on-surface leading-snug"
                    >
                      <span
                        className={`font-mono font-bold h-4 w-4 rounded-full inline-flex items-center justify-center shrink-0 text-[0.625rem] ${
                          activeRoute.code === 'TFN'
                            ? 'bg-ochre text-obsidian'
                            : 'bg-sky-400 text-obsidian'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <a
                    href={activeRoute.timetableUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-ochre/40 bg-ochre/10 px-2.5 py-1 font-label text-[0.6875rem] font-semibold text-ochre hover:bg-ochre/20 transition-colors"
                  >
                    <span>
                      {activeRoute.code === 'TFN' ? 'Line 30 Schedule (Moovit)' : 'Line 343 Schedule (Moovit)'}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={LA_PAZ_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/5 px-2.5 py-1 font-label text-[0.6875rem] font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    <MapPin className="h-3 w-3 text-terracotta" aria-hidden="true" />
                    <span>&quot;La Paz&quot; Stop Map</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Background-Free Tenerife Island Map (Airports Only) + Coverage Ledger */}
          <div className="col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-dark-on-surface min-w-0">
                <Navigation className="h-3.5 w-3.5 text-ochre shrink-0" aria-hidden="true" />
                <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider truncate">
                  Tenerife Airport Locator
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedAirport('TFN')}
                  className={`rounded px-2 py-0.5 font-mono text-[0.6875rem] font-bold cursor-pointer transition-colors ${
                    selectedAirport === 'TFN'
                      ? 'bg-ochre text-obsidian'
                      : 'bg-dark-surface-container text-dark-on-surface-variant hover:text-white'
                  }`}
                >
                  Locate TFN
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedAirport('TFS')}
                  className={`rounded px-2 py-0.5 font-mono text-[0.6875rem] font-bold cursor-pointer transition-colors ${
                    selectedAirport === 'TFS'
                      ? 'bg-sky-400 text-obsidian'
                      : 'bg-dark-surface-container text-dark-on-surface-variant hover:text-white'
                  }`}
                >
                  Locate TFS
                </button>
              </div>
            </div>

            {/* Background-Free Island Cutout Directly on Dark Obsidian Canvas */}
            <div className="flex flex-col gap-3">
              <div className="relative w-full">
                <img
                  src={ASSETS.tenerifeMap}
                  alt="Isolated map of Tenerife island showing Tenerife North Airport (TFN), Tenerife South Airport (TFS), and Puerto de la Cruz"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block select-none drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]"
                />

                {/* Clickable TFN Airport Hotspot */}
                <button
                  type="button"
                  onClick={() => setSelectedAirport('TFN')}
                  aria-label="Highlight Tenerife North Airport (TFN) on map"
                  style={{
                    left: `${AIRPORT_ROUTES.TFN.pinXPercent}%`,
                    top: `${AIRPORT_ROUTES.TFN.pinYPercent}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none"
                >
                  {selectedAirport === 'TFN' && (
                    <span className="absolute -inset-3 rounded-full border-4 border-ochre bg-ochre/25 animate-ping" />
                  )}
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform ${
                      selectedAirport === 'TFN'
                        ? 'border-ochre bg-ochre/30 scale-120 shadow-[0_0_24px_rgba(232,184,75,0.9)]'
                        : 'border-white/70 bg-black/25 hover:scale-110'
                    }`}
                  >
                    <span className="sr-only">TFN</span>
                  </span>
                  {selectedAirport === 'TFN' && (
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 whitespace-nowrap rounded bg-obsidian/95 border border-ochre px-2 py-0.5 font-mono text-[0.625rem] font-bold text-ochre shadow-lg">
                      TFN · Tenerife North Airport
                    </span>
                  )}
                </button>

                {/* Clickable TFS Airport Hotspot */}
                <button
                  type="button"
                  onClick={() => setSelectedAirport('TFS')}
                  aria-label="Highlight Tenerife South Airport (TFS) on map"
                  style={{
                    left: `${AIRPORT_ROUTES.TFS.pinXPercent}%`,
                    top: `${AIRPORT_ROUTES.TFS.pinYPercent}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none"
                >
                  {selectedAirport === 'TFS' && (
                    <span className="absolute -inset-3 rounded-full border-4 border-sky-400 bg-sky-400/25 animate-ping" />
                  )}
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform ${
                      selectedAirport === 'TFS'
                        ? 'border-sky-400 bg-sky-400/30 scale-120 shadow-[0_0_24px_rgba(56,189,248,0.9)]'
                        : 'border-white/70 bg-black/25 hover:scale-110'
                    }`}
                  >
                    <span className="sr-only">TFS</span>
                  </span>
                  {selectedAirport === 'TFS' && (
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 whitespace-nowrap rounded bg-obsidian/95 border border-sky-400 px-2 py-0.5 font-mono text-[0.625rem] font-bold text-sky-300 shadow-lg">
                      TFS · Tenerife South Airport
                    </span>
                  )}
                </button>

                {/* Destination: Puerto de la Cruz Marker */}
                <div
                  style={{
                    left: `${PUERTO_BASE_COORDS.pinXPercent}%`,
                    top: `${PUERTO_BASE_COORDS.pinYPercent}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-white border-2 border-white shadow-md">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Clean Status Strip Below Floating Island */}
              {activeRoute && (
                <div className="rounded-lg border border-dark-outline-variant bg-dark-surface-container px-3 py-2 flex items-center justify-between gap-2 text-[0.6875rem]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        activeRoute.code === 'TFN' ? 'bg-ochre' : 'bg-sky-400'
                      }`}
                    />
                    <span className="font-semibold text-white truncate">
                      {activeRoute.code}: {activeRoute.name} → La Paz, Puerto de la Cruz
                    </span>
                  </div>
                  <span className="font-mono text-dark-on-surface-variant shrink-0">
                    {activeRoute.busLine} · {activeRoute.duration}
                  </span>
                </div>
              )}
            </div>

            {/* Travel Reimbursement Limits */}
            <div className="border-t border-dark-outline-variant pt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[0.625rem] text-ochre uppercase tracking-widest font-semibold">
                  ROUND TRIP · INCLUDES LOCAL TRANSIT
                </span>
                <h3 className="font-title text-base font-bold text-dark-on-surface leading-tight">
                  Travel Reimbursement Limits
                </h3>
              </div>
              <p className="font-body text-[0.8125rem] text-dark-on-surface-variant leading-snug">
                Limits cover your flights plus local transport (train/bus) from your home location
                to the departure airport and from TFN/TFS airports in Tenerife. Keep all{' '}
                <strong className="text-white">
                  e-tickets, invoices, arrival/return boarding passes, and local transport tickets
                </strong>
                .
              </p>

              <div className="grid grid-cols-3 gap-2">
                {PARTICIPANT_COUNTRIES.map((country) => (
                  <div
                    key={country.code}
                    className="border-t border-dark-outline-variant pt-1.5 pb-1 px-1"
                  >
                    <span className="font-label text-[0.6875rem] text-dark-on-surface-variant uppercase block truncate">
                      {country.isHost ? 'SPAIN (HOST)' : country.name}
                    </span>
                    <p className="font-title text-sm font-bold text-ochre mt-0.5">
                      {country.reimbursementLimit}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Public TITSA Bus Visual Reference (Mobile Only) */}
            <div className="md:hidden flex-1 flex items-center pt-1">
              <figure className="w-full rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
                <div className="relative h-[10.5rem] overflow-hidden">
                  <img
                    src={ASSETS.titsaBus}
                    alt="Green TITSA public bus on a palm-lined street in Puerto de la Cruz, Tenerife"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_62%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                  <figcaption className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-white">
                      TITSA Public Bus · Look for the green buses
                    </span>
                    <span className="font-mono text-[0.625rem] font-bold text-ochre uppercase shrink-0">
                      Stop: La Paz
                    </span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </div>

        {/* Magazine Editorial Spread: Flexible Flight Connections & Extra Days */}
        <div className="border-t border-dark-outline-variant pt-6 flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ochre">
                TRAVEL PLANNING FEATURE · ROUTE FLEXIBILITY
              </span>
              <h3 className="font-display text-xl font-extrabold text-white uppercase tracking-tight leading-none">
                Flexible Flight Connections &amp; Extra Days
              </h3>
            </div>
            <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-wider text-terracotta whitespace-nowrap">
              MAX. 6 EXTRA DAYS COMBINED · SELF-FUNDED
            </span>
          </div>

          <div className="grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.16fr)_minmax(0,0.92fr)] divide-x divide-dark-outline-variant border-y border-dark-outline-variant">
            <article className="py-4 pr-3 md:pr-4 flex flex-col gap-2 min-w-0">
              <div className="flex items-baseline justify-between gap-2 border-b border-dark-outline-variant/60 pb-2">
                <span className="font-display text-2xl font-extrabold leading-none text-ochre">
                  01
                </span>
                <span className="font-label text-[0.625rem] font-semibold uppercase tracking-widest text-dark-on-surface-variant">
                  Split Bookings
                </span>
              </div>
              <h4 className="font-title text-base font-bold text-white leading-tight">
                Combine 2+ Bookings via Mainland Spain
              </h4>
              <p className="font-body text-[0.8125rem] leading-snug text-dark-on-surface-variant">
                No direct flight to Tenerife? Combine two or more bookings: fly from your city to{' '}
                <strong className="text-white">Barcelona, Madrid, Valencia, or Malaga</strong> (and
                back), then take a separate segment to <strong className="text-white">TFN or TFS</strong>.
                You can spend <strong className="text-ochre">2–3 days</strong> there for better
                connections.
              </p>
            </article>

            <article className="py-4 px-3.5 md:px-5 flex flex-col gap-2 min-w-0">
              <div className="flex items-baseline justify-between gap-2 border-b border-dark-outline-variant/60 pb-2">
                <span className="font-display text-2xl font-extrabold leading-none text-ochre">
                  02
                </span>
                <span className="font-label text-[0.625rem] font-semibold uppercase tracking-widest text-dark-on-surface-variant">
                  Island Extra Days
                </span>
              </div>
              <h4 className="font-title text-base font-bold text-white leading-tight">
                2–3 Extra Days on Tenerife
              </h4>
              <p className="font-body text-[0.8125rem] leading-snug text-dark-on-surface-variant">
                Because the programme does not include organized excursions or group tours, we
                recommend arriving or departing with{' '}
                <strong className="text-ochre">2–3 extra days</strong> alongside the{' '}
                <strong className="text-white">19 Feb free day</strong> to enjoy sightseeing in{' '}
                <strong className="text-white">Buenavista del Norte</strong> (volcanic cliffs &amp;
                nature), <strong className="text-white">Los Cristianos</strong> (sandy beaches), or{' '}
                <strong className="text-white">Santa Cruz de Tenerife</strong> (the capital).
              </p>
            </article>

            <article className="py-4 pl-3 md:pl-4 flex flex-col gap-2 min-w-0">
              <div className="flex items-baseline justify-between gap-2 border-b border-dark-outline-variant/60 pb-2">
                <span className="font-display text-2xl font-extrabold leading-none text-terracotta">
                  03
                </span>
                <span className="font-label text-[0.625rem] font-semibold uppercase tracking-widest text-dark-on-surface-variant">
                  6-Day Cap &amp; Costs
                </span>
              </div>
              <h4 className="font-title text-base font-bold text-white leading-tight">
                Max. 6 Extra Days · Self-Funded Stay
              </h4>
              <p className="font-body text-[0.8125rem] leading-snug text-dark-on-surface-variant">
                If needed, you can use up to <strong className="text-white">max. 6 extra days</strong>{' '}
                total to find the most economical flights and explore both mainland Spain and
                Tenerife. All extra-day expenses (accommodation, food, local transport) are covered
                by yourself.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

