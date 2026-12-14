export function ScheduleSection() {
  return (
    <section id="schedule" className="bg-light-surface text-light-on-surface">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-2.5 text-light-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            PROGRAMME &nbsp;|&nbsp; SCHEDULE
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-light-primary font-semibold whitespace-nowrap">
            6 ACTIVITY DAYS &nbsp;|&nbsp; 2 TRAVEL DAYS
          </span>
        </div>

        {/* Heading + Editorial Schedule Release Note */}
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-5">
            <h2 className="poster-section-title text-light-on-surface uppercase leading-none md:whitespace-nowrap">
              WEEK
              <br className="md:hidden" />{' '}
              <span className="text-light-primary">RHYTHM</span>
            </h2>
          </div>

          <div className="col-span-7">
            <p className="font-body text-[0.9375rem] leading-snug text-light-on-surface-variant text-pretty">
              The full schedule will be published two weeks before the project. Expect a mix of
              experiential workshops, reflection circles, outdoor recovery moments, and co-creation
              sprints.
            </p>
          </div>
        </div>

        {/* Three Date Blocks: Arrival, Activity Days, Departure */}
        <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)_minmax(0,0.85fr)] md:grid-cols-3 divide-x divide-light-outline-variant border-y border-light-outline-variant">
          <article className="py-4 pr-2.5 md:pr-4 flex flex-col gap-1 min-w-0">
            <span className="font-label text-[0.625rem] md:text-[0.6875rem] font-semibold tracking-wider uppercase text-light-secondary">
              ARRIVAL · 13 FEB 2027
            </span>
            <h3 className="font-title text-sm md:text-base font-bold text-light-on-surface leading-tight">
              Arrival &amp; Welcome
            </h3>
            <p className="font-body text-[0.75rem] md:text-[0.8125rem] leading-snug text-light-on-surface-variant">
              Check-in at BLUESEA Puerto Resort and an informal welcome evening to meet the group.
            </p>
          </article>

          <article className="py-4 px-3 md:px-4 flex flex-col gap-1 min-w-0">
            <span className="font-label text-[0.625rem] md:text-[0.6875rem] font-semibold tracking-wider uppercase text-light-primary">
              ACTIVITY DAYS · 14-19 FEB 2027
            </span>
            <h3 className="font-title text-sm md:text-base font-bold text-light-on-surface leading-tight">
              Core Labs
            </h3>
            <p className="font-body text-[0.75rem] md:text-[0.8125rem] leading-snug text-light-on-surface-variant">
              Six activity days of experiential workshops, reflection circles, outdoor recovery
              moments, and co-creation sprints.
            </p>
          </article>

          <article className="py-4 pl-2.5 md:pl-4 flex flex-col gap-1 min-w-0">
            <span className="font-label text-[0.625rem] md:text-[0.6875rem] font-semibold tracking-wider uppercase text-light-tertiary">
              DEPARTURE · 20 FEB 2027
            </span>
            <h3 className="font-title text-sm md:text-base font-bold text-light-on-surface leading-tight">
              Departure
            </h3>
            <p className="font-body text-[0.75rem] md:text-[0.8125rem] leading-snug text-light-on-surface-variant">
              Travel home with your personal stress-mapping plan and Peer-Support Trio connections.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
