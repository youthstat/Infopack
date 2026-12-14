import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../../data/infopackData';

export function HeroSection() {
  const scrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header id="top" className="bg-dark-surface text-dark-on-surface pb-5">
      <div className="max-w-6xl mx-auto px-4 pt-5 pb-2 flex flex-col gap-4">
        {/* Mobile Hero Header */}
        <div className="md:hidden flex flex-col gap-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-label text-[0.6875rem] font-medium text-ochre tracking-widest uppercase leading-snug">
                <span className="block">Stress Management for Youth Workers</span>
                <span className="block text-dark-on-surface-variant">
                  Tenerife · Puerto de la Cruz
                </span>
              </p>
            </div>

            <div className="-mt-1 inline-flex items-stretch rounded-lg border border-ochre/60 bg-dark-surface-container overflow-hidden shadow-md shrink-0">
              <div className="bg-ochre px-2.5 py-1 flex items-center justify-center text-obsidian leading-none shrink-0">
                <span className="font-display text-base font-extrabold tracking-tight">
                  13–20
                </span>
              </div>
              <div className="px-2.5 py-1 flex flex-col justify-center text-left">
                <span className="font-mono text-[0.625rem] font-bold uppercase tracking-widest text-ochre leading-none">
                  FEBRUARY
                </span>
                <span className="font-mono text-[0.6875rem] font-bold text-white leading-none mt-0.5">
                  2027
                </span>
              </div>
            </div>
          </div>

          <h1 className="font-display font-extrabold text-dark-on-surface hero-kinetic-title uppercase">
            <span className="block whitespace-nowrap">
              <span className="kinetic-word">Empower</span>{' '}
              <span className="kinetic-word text-terracotta">&amp;</span>
            </span>
            <span className="block kinetic-word">Recharge</span>
          </h1>

          <p className="font-body text-[0.78125rem] leading-snug text-dark-on-surface-variant max-w-[92%]">
            From burnout to balance: pause, breathe, and keep showing up without burning out.
          </p>
        </div>

        {/* Desktop Hero Header (Restored with 2027) */}
        <div className="hidden md:flex flex-row items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-label text-[0.6875rem] font-medium text-ochre tracking-widest uppercase mb-1">
              Stress Management for Youth Workers · Tenerife · 13-20 Feb 2027
            </p>
            <h1 className="font-display font-extrabold text-dark-on-surface hero-kinetic-title uppercase">
              <span className="block whitespace-nowrap">
                <span className="kinetic-word">Empower</span>{' '}
                <span className="kinetic-word text-terracotta">&amp;</span>
              </span>
              <span className="block kinetic-word">Recharge</span>
            </h1>
          </div>
          <div className="flex flex-col items-end gap-2.5 shrink-0 max-w-md">
            <div className="inline-flex items-stretch rounded-lg border border-ochre/60 bg-dark-surface-container overflow-hidden shadow-md">
              <div className="bg-ochre px-3 py-1.5 flex items-center justify-center text-obsidian leading-none shrink-0">
                <span className="font-display text-xl font-extrabold tracking-tight">
                  13–20
                </span>
              </div>
              <div className="px-3 py-1.5 flex flex-col justify-center text-left">
                <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-widest text-ochre leading-none">
                  FEBRUARY
                </span>
                <span className="font-mono text-xs font-bold text-white leading-none mt-1">
                  2027
                </span>
              </div>
            </div>
            <p className="font-body text-[0.875rem] leading-snug text-dark-on-surface-variant text-right">
              From burnout to balance: pause, breathe, and keep showing up without burning out.
            </p>
          </div>
        </div>

        {/* Sculpted Poster Photo Frame */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative rounded-xl overflow-hidden bg-dark-surface-container border border-dark-outline-variant/60 aspect-[16/5]"
        >
          <img
            src={ASSETS.heroCover}
            alt="Aerial view of Tenerife volcanic black-sand coastline and Atlantic surf"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/85 via-dark-surface/20 to-transparent pointer-events-none" />

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => scrollTo('why')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary px-4 py-2 text-white font-label text-xs font-semibold transition-transform duration-200 hover:scale-[1.03] hover:bg-terracotta cursor-pointer whitespace-nowrap"
            >
              <span>Read the Infopack</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-4">
              <span className="font-label text-[0.6875rem] tracking-wider text-dark-on-surface uppercase whitespace-nowrap">
                ERASMUS+ KA153-YOU
              </span>
              <span className="font-label text-[0.6875rem] font-semibold tracking-wider text-ochre uppercase whitespace-nowrap">
                18 YOUTH WORKERS
              </span>
            </div>
          </div>
        </motion.div>

        {/* Interactive Bottom Poster Micro-Strip */}
        <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-dark-outline-variant text-dark-on-surface-variant">
          <button
            type="button"
            onClick={() => scrollTo('venue')}
            className="font-label text-[0.6875rem] tracking-wider uppercase hover:text-ochre transition-colors cursor-pointer whitespace-nowrap"
          >
            PUERTO DE LA CRUZ, TENERIFE
          </button>
          <button
            type="button"
            onClick={() => scrollTo('why')}
            className="font-label text-[0.6875rem] tracking-wider uppercase hover:text-ochre transition-colors cursor-pointer whitespace-nowrap"
          >
            6 ACTIVITY DAYS + 2 TRAVEL DAYS
          </button>
          <button
            type="button"
            onClick={() => scrollTo('good-to-know')}
            className="font-label text-[0.6875rem] tracking-wider uppercase hover:text-ochre transition-colors cursor-pointer whitespace-nowrap"
          >
            13 / 02 / 2027 - 20 / 02 / 2027
          </button>
        </div>
      </div>
    </header>
  );
}
