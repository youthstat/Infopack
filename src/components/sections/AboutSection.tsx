import { ASSETS } from '../../data/infopackData';

export function AboutSection() {
  return (
    <section
      id="why"
      className="bg-light-primary text-white py-12 lg:py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
        {/* Single-Line Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4 text-white/80">
          <span className="font-label text-xs tracking-widest uppercase text-ochre">
            ABOUT THE PROJECT &nbsp;|&nbsp; PREVENTIVE CARE
          </span>
          <span className="font-label text-xs tracking-widest uppercase">
            CALM · GROUNDED · RESILIENT
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Monumental Poster Type + Cropped Sunlit Mountain Village Photo */}
          <div className="lg:col-span-6 relative flex flex-col items-center">
            <p className="poster-section-title text-white uppercase text-center select-none mb-2">
              ABOUT THE PROJECT
            </p>
            <div className="w-full rounded-2xl overflow-hidden shadow-lg bg-ocean-blue aspect-[3/2]">
              <img
                src={ASSETS.aboutVillage}
                alt="Sunlit mountain village perched above green valleys and the Atlantic Ocean in Tenerife"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* About Copy */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-headline text-3xl md:text-[44px] md:leading-[48px] font-bold text-white text-balance">
              From Burnout to Balance
            </h2>
            <p className="font-body text-[17px] leading-7 text-white/95 text-pretty">
              Youth work is demanding, and you give your energy to others every day. Across our
              six-country needs survey, 78% to 92% of surveyed youth workers reported frequent
              stress. This week is for you to pause, recharge, and protect your well-being without
              burning out.
            </p>
            <p className="font-body text-[15px] leading-6 text-light-on-primary-container border-l-2 border-ochre pl-4 text-pretty">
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
