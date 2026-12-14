import { PARTICIPANT_COUNTRIES } from '../../data/infopackData';
import { CountryFlag } from '../common/CountryFlag';

export function ParticipantsSection() {
  return (
    <section
      id="participants"
      className="bg-light-surface max-w-6xl mx-auto px-6 py-12 lg:py-20"
    >
      <div className="flex flex-col gap-10">
        {/* Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4 text-light-on-surface-variant">
          <span className="font-label text-xs tracking-widest uppercase">
            COHORT &nbsp;|&nbsp; PARTICIPANTS &amp; COUNTRIES
          </span>
          <span className="font-label text-xs tracking-widest uppercase text-light-secondary font-semibold">
            18+ &nbsp;|&nbsp; 3 PER COUNTRY
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="poster-section-title text-light-secondary uppercase text-balance">
              18 YOUTH
              <br />
              <span className="text-light-on-surface">WORKERS</span>
            </h2>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-variant text-pretty">
              18 youth workers, 3 from each partner country. You are youth centre coordinators,
              trainers, project managers, and volunteers working with young people in contexts of
              social tension or vulnerability.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {PARTICIPANT_COUNTRIES.map((country) => (
              <article
                key={country.code}
                className="rounded-xl p-4 border border-light-outline-variant bg-white flex flex-col gap-2"
              >
                <div
                  className={`h-1 w-full rounded-full ${
                    country.isHost ? 'bg-light-secondary' : 'bg-light-primary'
                  }`}
                />
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className={`font-label text-xs font-semibold ${
                      country.isHost ? 'text-light-secondary' : 'text-light-primary'
                    }`}
                  >
                    {country.roleLabel}
                  </span>
                  <CountryFlag code={country.code} />
                </div>
                <p className="font-title text-lg font-bold text-light-on-surface">
                  {country.name}
                </p>
                <p className="font-label text-xs text-light-on-surface-variant">
                  {country.ageRequirement}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
