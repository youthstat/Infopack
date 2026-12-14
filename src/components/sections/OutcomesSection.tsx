import { Check, ChevronDown, Compass, Network, Wrench } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, OUTCOMES_LIST } from '../../data/infopackData';
import type { OutcomeItem } from '../../types/infopack';

function OutcomeIcon({ name }: { name: OutcomeItem['iconName'] }) {
  const cls = 'h-4 w-4 text-ochre shrink-0 mt-0.5';
  switch (name) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
  }
}

export function OutcomesSection() {
  const [expandedId, setExpandedId] = useState<string>(OUTCOMES_LIST[0].id);

  return (
    <section id="outcomes" className="bg-light-primary text-white">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-2.5 text-white/80">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            TAKEAWAYS &nbsp;|&nbsp; OUTCOMES
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-ochre font-semibold whitespace-nowrap">
            OPEN TOOLKIT &nbsp;|&nbsp; PEER TRIOS
          </span>
        </div>

        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-5">
            <figure className="rounded-xl overflow-hidden shadow-lg bg-ocean-blue border border-white/15">
              <img
                src={ASSETS.outcomesValley}
                alt="Golden sunset light over a tropical mountain valley overlooking the ocean in Tenerife"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-[19rem] object-cover object-center"
              />
              <figcaption className="bg-dark-surface/65 px-3 py-2 font-label text-[0.6875rem] tracking-wider uppercase text-ochre leading-tight">
                Toolkit + Peer Trios · Concrete Local Impact
              </figcaption>
            </figure>
          </div>

          <div className="col-span-7 flex flex-col gap-3.5">
            <h2 className="poster-section-title text-white uppercase md:whitespace-nowrap">
              WHAT YOU
              <br className="md:hidden" />{' '}
              <span className="text-ochre">LEAVE WITH</span>
            </h2>

            <div className="divide-y divide-white/20 border-y border-white/20">
              {OUTCOMES_LIST.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div key={item.id} className="py-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === item.id ? '' : item.id))
                      }
                      aria-expanded={isExpanded}
                      className="w-full text-left flex items-start justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-start gap-2.5">
                        <OutcomeIcon name={item.iconName} />
                        <div>
                          <h3 className="font-title text-base font-bold text-white group-hover:text-ochre transition-colors leading-tight">
                            {item.title}
                          </h3>
                          <p className="font-body text-[0.8125rem] text-white/85 mt-0.5 leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-ochre shrink-0 mt-0.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <ul className="mt-2 ml-6 flex flex-col gap-1 border-l border-ochre/40 pl-3">
                        {item.takeawayPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-1.5 font-body text-xs text-light-on-primary-container leading-snug"
                          >
                            <Check
                              className="h-3.5 w-3.5 text-ochre shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
