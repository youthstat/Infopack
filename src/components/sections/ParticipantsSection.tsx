import { PARTICIPANT_COUNTRIES } from '../../data/infopackData';
import { CountryFlag } from '../common/CountryFlag';

export function ParticipantsSection() {
  return (
    <section
      id="participants"
      className="bg-light-surface max-w-6xl mx-auto px-4 py-10"
    >
      <div className="flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-2.5 text-light-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            COHORT &nbsp;|&nbsp; PARTICIPANTS &amp; COUNTRIES
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-light-secondary font-semibold whitespace-nowrap">
            18+ &nbsp;|&nbsp; 3 PER COUNTRY
          </span>
        </div>

        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-5 flex flex-col gap-2.5">
            <h2 className="poster-section-title text-light-secondary uppercase text-balance">
              18 YOUTH
              <br />
              <span className="text-light-on-surface">WORKERS</span>
            </h2>
            <p className="font-body text-[0.875rem] leading-snug text-light-on-surface-variant text-pretty">
              18 youth workers, 3 from each partner country. You are youth centre coordinators,
              trainers, project managers, and volunteers working with young people in contexts of
              social tension or vulnerability.
            </p>
          </div>

          <div className="col-span-7 grid grid-cols-3 gap-2.5">
            {PARTICIPANT_COUNTRIES.map((country) => (
              <article
                key={country.code}
                className="rounded-lg p-2.5 border border-light-outline-variant bg-white flex flex-col gap-1"
              >
                <div
                  className={`h-0.5 w-full rounded-full ${
                    country.isHost ? 'bg-light-secondary' : 'bg-light-primary'
                  }`}
                />
                <div className="flex items-center justify-between gap-1.5 pt-0.5">
                  <span
                    className={`font-label text-[0.6875rem] font-semibold truncate ${
                      country.isHost ? 'text-light-secondary' : 'text-light-primary'
                    }`}
                  >
                    {country.roleLabel}
                  </span>
                  <CountryFlag code={country.code} className="h-3 w-4.5" />
                </div>
                <p className="font-title text-sm font-bold text-light-on-surface leading-tight">
                  {country.name}
                </p>
                <p className="font-label text-[0.6875rem] text-light-on-surface-variant leading-tight">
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
