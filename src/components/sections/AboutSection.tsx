import { ASSETS } from '../../data/infopackData';

export function AboutSection() {
  return (
    <section
      id="why"
      className="bg-light-primary text-white py-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col gap-5">
        {/* Single-Line Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-2.5 text-white/80">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-ochre whitespace-nowrap">
            ABOUT THE PROJECT &nbsp;|&nbsp; PREVENTIVE CARE
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            CALM · GROUNDED · RESILIENT
          </span>
        </div>

        <h2 className="poster-section-title text-white uppercase leading-none">
          ABOUT THE <span className="text-ochre">PROJECT</span>
        </h2>

        <div className="grid grid-cols-12 gap-6 items-stretch">
          {/* Sunlit Mountain Village Photo matched to text column height */}
          <div className="col-span-6">
            <div className="relative w-full h-full min-h-[13rem] rounded-xl overflow-hidden shadow-lg bg-ocean-blue">
              <img
                src={ASSETS.aboutVillage}
                alt="Sunlit mountain village perched above green valleys and the Atlantic Ocean in Tenerife"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* About Copy */}
          <div className="col-span-6 flex flex-col justify-center gap-3.5">
            <h3 className="font-headline text-[1.875rem] leading-[2.1rem] font-bold text-white text-balance">
              From Burnout to Balance
            </h3>
            <p className="font-body text-[0.9375rem] leading-snug text-white/95 text-pretty">
              Youth work is deeply rewarding, yet supporting others every day takes real emotional
              and mental energy. Over time, constant pressure can quietly drain your motivation and
              balance. This week gives you space to pause, recharge, and build sustainable habits so
              you can keep showing up without burning out.
            </p>
            <p className="font-body text-[0.8125rem] leading-snug text-light-on-primary-container border-l-2 border-ochre pl-3 text-pretty">
              This is a preventive, non-formal education project, not clinical therapy. Every
              session honors the &quot;right to pass&quot; rule, and together we co-create an
              open-access Well-being in Youth Work Toolkit for your local community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
