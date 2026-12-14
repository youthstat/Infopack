import { Bus, Clock, MapPin, Navigation, Plane, Receipt } from 'lucide-react';
import { useState } from 'react';
import {
  AIRPORT_ROUTES,
  ASSETS,
  PARTICIPANT_COUNTRIES,
  PUERTO_BASE_COORDS,
} from '../../data/infopackData';
import type { AirportId, CountryCode } from '../../types/infopack';

export function TravelMapSection() {
  const [selectedAirport, setSelectedAirport] = useState<AirportId | null>('TFN');
  const [selectedCoverageCountry, setSelectedCoverageCountry] = useState<CountryCode>('ES');

  const activeRoute = selectedAirport ? AIRPORT_ROUTES[selectedAirport] : null;
  const activeCountry =
    PARTICIPANT_COUNTRIES.find((c) => c.code === selectedCoverageCountry) ??
    PARTICIPANT_COUNTRIES[0];

  return (
    <section id="travel" className="bg-dark-surface text-dark-on-surface">
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20 flex flex-col gap-10">
        {/* Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-outline-variant pb-4 text-dark-on-surface-variant">
          <span className="font-label text-xs tracking-widest uppercase text-ochre font-semibold">
            TRANSIT LOG &nbsp;|&nbsp; TRAVEL &amp; TRANSFER
          </span>
          <span className="font-label text-xs tracking-widest uppercase">
            TFS &nbsp;|&nbsp; TFN &nbsp;|&nbsp; GUAGUAS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Transfer Notice, Airport Selector & Expandable Guagua Guide */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="poster-section-title text-dark-on-surface uppercase text-balance">
              ARRIVING
              <br />
              <span className="text-terracotta">IN TENERIFE</span>
            </h2>

            <div className="border-l-2 border-terracotta pl-4 py-1">
              <p className="font-title text-base font-bold text-dark-secondary">
                No organized transfer
              </p>
              <p className="font-body text-[15px] text-dark-on-surface/90 mt-1">
                Participants must make their own way from the airport to Puerto de la Cruz.
              </p>
            </div>

            <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant text-pretty">
              Tenerife has two airports (<strong>TFN</strong> &amp; <strong>TFS</strong>). Click
              either airport below or tap directly on the island map to pinpoint where it is
              located on Tenerife.
            </p>

            {/* Interactive Two-Airport Selector Buttons */}
            <div className="flex flex-col gap-3">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-ochre">
                Select Your Arrival Airport to Locate on Map
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['TFN', 'TFS'] as const).map((code) => {
                  const airport = AIRPORT_ROUTES[code];
                  const isSelected = selectedAirport === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setSelectedAirport(code)}
                      aria-pressed={isSelected}
                      className={`text-left rounded-xl p-4 border transition-all duration-200 cursor-pointer flex flex-col gap-1.5 ${
                        isSelected
                          ? code === 'TFN'
                            ? 'bg-ochre/15 border-ochre ring-2 ring-ochre/30'
                            : 'bg-sky-500/15 border-sky-400 ring-2 ring-sky-400/30'
                          : 'bg-dark-surface-container border-dark-outline-variant hover:border-white/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-sm font-bold ${
                            code === 'TFN' ? 'text-ochre' : 'text-sky-300'
                          }`}
                        >
                          {airport.code}
                        </span>
                        <Plane
                          className={`h-4 w-4 ${
                            code === 'TFN' ? 'text-ochre' : 'text-sky-300'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-title text-sm font-bold text-white">{airport.name}</p>
                      <p className="font-body text-xs text-dark-on-surface-variant">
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
                className="rounded-xl border border-dark-outline-variant bg-dark-surface-container p-5 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-outline-variant pb-3">
                  <div>
                    <span
                      className={`font-mono text-xs font-bold uppercase ${
                        activeRoute.code === 'TFN' ? 'text-ochre' : 'text-sky-300'
                      }`}
                    >
                      {activeRoute.code} · {activeRoute.busColor}
                    </span>
                    <h3 className="font-title text-lg font-bold text-white mt-0.5">
                      {activeRoute.localName}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-dark-on-surface">
                    <Bus className="h-4 w-4 text-ochre shrink-0" aria-hidden="true" />
                    <span>{activeRoute.busLine}</span>
                  </div>
                  <div className="flex items-center gap-2 text-dark-on-surface">
                    <Clock className="h-4 w-4 text-ochre shrink-0" aria-hidden="true" />
                    <span>{activeRoute.duration}</span>
                  </div>
                </div>

                <p className="font-body text-sm text-dark-on-surface-variant">
                  {activeRoute.summary}
                </p>

                <ol className="flex flex-col gap-2 pt-1">
                  {activeRoute.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5 text-xs text-dark-on-surface">
                      <span
                        className={`font-mono font-bold h-5 w-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                          activeRoute.code === 'TFN'
                            ? 'bg-ochre text-obsidian'
                            : 'bg-sky-400 text-obsidian'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="leading-relaxed pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Right Column: Background-Free Tenerife Island Map (Airports Only) + Coverage Ledger */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-dark-on-surface">
                <Navigation className="h-4 w-4 text-ochre" aria-hidden="true" />
                <span className="font-label text-xs font-semibold uppercase tracking-wider">
                  Tenerife Airport Locator
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedAirport('TFN')}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold cursor-pointer transition-colors ${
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
                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold cursor-pointer transition-colors ${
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
            <div className="flex flex-col gap-4">
              <div className="relative w-full">
                <img
                  src={ASSETS.tenerifeMap}
                  alt="Isolated map of Tenerife island showing Tenerife North Airport (TFN), Tenerife South Airport (TFS), and Puerto de la Cruz"
                  referrerPolicy="no-referrer"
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
                    <span className="absolute -inset-4 rounded-full border-4 border-ochre bg-ochre/25 animate-ping" />
                  )}
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform ${
                      selectedAirport === 'TFN'
                        ? 'border-ochre bg-ochre/30 scale-125 shadow-[0_0_24px_rgba(232,184,75,0.9)]'
                        : 'border-white/70 bg-black/25 hover:scale-110'
                    }`}
                  >
                    <span className="sr-only">TFN</span>
                  </span>
                  {selectedAirport === 'TFN' && (
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap rounded-md bg-obsidian/95 border border-ochre px-2.5 py-1 font-mono text-[11px] font-bold text-ochre shadow-lg">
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
                    <span className="absolute -inset-4 rounded-full border-4 border-sky-400 bg-sky-400/25 animate-ping" />
                  )}
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform ${
                      selectedAirport === 'TFS'
                        ? 'border-sky-400 bg-sky-400/30 scale-125 shadow-[0_0_24px_rgba(56,189,248,0.9)]'
                        : 'border-white/70 bg-black/25 hover:scale-110'
                    }`}
                  >
                    <span className="sr-only">TFS</span>
                  </span>
                  {selectedAirport === 'TFS' && (
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-md bg-obsidian/95 border border-sky-400 px-2.5 py-1 font-mono text-[11px] font-bold text-sky-300 shadow-lg">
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
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-terracotta text-white border-2 border-white shadow-md">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Clean Status Strip Below Floating Island */}
              {activeRoute && (
                <div className="rounded-xl border border-dark-outline-variant bg-dark-surface-container px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        activeRoute.code === 'TFN' ? 'bg-ochre' : 'bg-sky-400'
                      }`}
                    />
                    <span className="font-semibold text-white">
                      {activeRoute.code}: {activeRoute.name}
                    </span>
                  </div>
                  <span className="font-mono text-dark-on-surface-variant">
                    {activeRoute.distanceKm} · {activeRoute.busLine}
                  </span>
                </div>
              )}
            </div>

            {/* Travel Reimbursement Limits (Interactive Editorial Hairline Ledger) */}
            <div className="border-t border-dark-outline-variant pt-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-title text-xl font-bold text-dark-on-surface">
                  Travel Cost Coverage
                </h3>
                <span className="font-label text-xs text-ochre uppercase font-semibold">
                  PER PERSON · ROUND TRIP
                </span>
              </div>
              <p className="font-body text-[15px] text-dark-on-surface-variant">
                Erasmus+ reimburses travel costs up to your country&apos;s limit. Keep all original
                receipts, invoices, e-tickets, and boarding passes.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PARTICIPANT_COUNTRIES.map((country) => {
                  const isActive = country.code === selectedCoverageCountry;
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => setSelectedCoverageCountry(country.code)}
                      className={`text-left border-t pt-2.5 pb-2 px-2 rounded-b-md transition-colors cursor-pointer ${
                        isActive
                          ? 'border-ochre bg-dark-surface-container'
                          : 'border-dark-outline-variant hover:bg-dark-surface-container/60'
                      }`}
                    >
                      <span className="font-label text-xs text-dark-on-surface-variant uppercase">
                        {country.isHost ? 'SPAIN (HOST)' : country.name}
                      </span>
                      <p className="font-title text-base font-bold text-ochre mt-0.5">
                        {country.reimbursementLimit}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-lg border border-dark-outline-variant bg-dark-surface-container-low px-4 py-3 flex items-start gap-3">
                <Receipt className="h-4 w-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-xs text-dark-on-surface-variant">
                  <span className="font-semibold text-white">
                    {activeCountry.organization} ({activeCountry.city}):{' '}
                  </span>
                  Listed limit: <strong className="text-ochre">{activeCountry.reimbursementLimit}</strong>{' '}
                  (to be confirmed in the official confirmation pack).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
