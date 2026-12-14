import { Check, ChevronDown, Compass, Network, Wrench } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, OUTCOMES_LIST } from '../../data/infopackData';
import type { OutcomeItem } from '../../types/infopack';

function OutcomeIcon({ name }: { name: OutcomeItem['iconName'] }) {
  const cls = 'h-5 w-5 text-ochre shrink-0 mt-0.5';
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
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20 flex flex-col gap-10">
        {/* Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4 text-white/80">
          <span className="font-label text-xs tracking-widest uppercase">
            TAKEAWAYS &nbsp;|&nbsp; OUTCOMES
          </span>
          <span className="font-label text-xs tracking-widest uppercase text-ochre font-semibold">
            OPEN TOOLKIT &nbsp;|&nbsp; PEER TRIOS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <figure className="rounded-2xl overflow-hidden shadow-lg bg-ocean-blue border border-white/15">
              <img
                src={ASSETS.outcomesValley}
                alt="Golden sunset light over a tropical mountain valley overlooking the ocean in Tenerife"
                referrerPolicy="no-referrer"
                className="w-full h-80 lg:h-[430px] object-cover object-center"
              />
              <figcaption className="bg-dark-surface/65 px-4 py-3 font-label text-xs tracking-wider uppercase text-ochre">
                Toolkit + Peer Trios · Concrete Local Impact
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="poster-section-title text-white uppercase">
              WHAT YOU
              <br />
              <span className="text-ochre">LEAVE WITH</span>
            </h2>

            <div className="divide-y divide-white/20 border-y border-white/20">
              {OUTCOMES_LIST.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === item.id ? '' : item.id))
                      }
                      aria-expanded={isExpanded}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                    >
                      <div className="flex items-start gap-4">
                        <OutcomeIcon name={item.iconName} />
                        <div>
                          <h3 className="font-title text-xl font-bold text-white group-hover:text-ochre transition-colors">
                            {item.title}
                          </h3>
                          <p className="font-body text-[15px] text-white/85 mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-ochre shrink-0 mt-1 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <ul className="mt-3 ml-9 flex flex-col gap-1.5 border-l border-ochre/40 pl-4">
                        {item.takeawayPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 font-body text-sm text-light-on-primary-container"
                          >
                            <Check
                              className="h-4 w-4 text-ochre shrink-0 mt-0.5"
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
