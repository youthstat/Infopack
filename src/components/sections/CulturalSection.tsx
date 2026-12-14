import { Camera, Flame, Gift } from 'lucide-react';
import { SOUVENIR_EXAMPLES } from '../../data/infopackData';

export function CulturalSection() {
  return (
    <section id="cultural" className="bg-light-surface">
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20 flex flex-col gap-10">
        {/* Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4 text-light-on-surface-variant">
          <span className="font-label text-xs tracking-widest uppercase">
            CULTURAL EXCHANGE &nbsp;|&nbsp; EVENINGS
          </span>
          <span className="font-label text-xs tracking-widest uppercase text-light-secondary font-semibold">
            BRING YOUR FLAG &nbsp;|&nbsp; SOUVENIR SWAP
          </span>
        </div>

        {/* Top Row: Cultural Evenings + Placeholder Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="poster-section-title text-light-on-surface uppercase text-balance">
              CULTURAL
              <br />
              <span className="text-light-secondary">NIGHTS &amp; SWAP</span>
            </h2>
            <p className="font-body text-[17px] leading-7 text-light-on-surface-variant text-pretty">
              Evenings are for sharing who we are beyond work: stories, music, traditions, and a
              warm souvenir exchange between all six countries.
            </p>

            <article className="border-t-2 border-light-primary pt-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-light-primary">
                <Flame className="h-5 w-5" aria-hidden="true" />
                <span className="font-label text-xs font-semibold uppercase tracking-widest">
                  Cultural Evenings
                </span>
              </div>
              <h3 className="font-title text-xl font-bold text-light-on-surface">
                Share Your Heritage
              </h3>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant">
                Prepare a short, creative presentation of your country. Think beyond snacks and
                explore music, traditions, games, or stories. Don&apos;t forget to bring your
                national flag!
              </p>
            </article>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border-2 border-dashed border-light-outline-variant bg-light-surface-container-low/75 h-72 sm:h-96 lg:h-[400px] px-8 py-10 flex flex-col items-center justify-center text-center gap-4">
              <div className="h-14 w-14 rounded-full bg-white border border-light-outline-variant flex items-center justify-center text-light-secondary shadow-sm">
                <Camera className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="font-title text-xl sm:text-2xl font-bold text-light-on-surface max-w-md leading-snug">
                Дівчата, якщо у вас є фото, надішліть, будь ласка, у мене 0. Дякую
              </p>
              <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-on-surface-variant">
                Cultural Evening Photo Placeholder
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Horizontal Line: Bring Something to Swap + 6 Souvenir Sticker Examples */}
        <article className="border-t-2 border-light-secondary pt-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-light-secondary">
                <Gift className="h-5 w-5" aria-hidden="true" />
                <span className="font-label text-xs font-semibold uppercase tracking-widest">
                  Souvenir Exchange
                </span>
              </div>
              <h3 className="font-title text-2xl font-bold text-light-on-surface">
                Bring Something to Swap
              </h3>
            </div>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-variant max-w-xl">
              We will host a friendly souvenir exchange during the week. Pack small, meaningful
              keepsakes from your home country to trade with fellow youth workers.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 items-end pt-2">
            {SOUVENIR_EXAMPLES.map((item) => (
              <div key={item.code} className="flex flex-col items-center text-center gap-2.5">
                <div className="h-28 w-full flex items-center justify-center p-1">
                  <img
                    src={item.image}
                    alt={`${item.country} souvenir examples: ${item.label}`}
                    className="max-h-full max-w-full object-contain drop-shadow-sm hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs font-bold uppercase tracking-wider text-light-primary">
                    {item.country}
                  </span>
                  <span className="font-body text-xs text-light-on-surface-variant">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
