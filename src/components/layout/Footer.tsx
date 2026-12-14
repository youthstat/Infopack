import { ArrowUp } from 'lucide-react';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-4 pt-6 pb-24 md:py-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-dark-outline-variant">
          <div className="flex items-center gap-4">
            <BrandLogo size="md" tone="dark" />
            <EuCoFundedBadge />
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 font-label text-xs font-semibold text-ochre hover:underline cursor-pointer whitespace-nowrap"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 text-dark-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            STEP INTO BALANCE
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-ochre whitespace-nowrap">
            ERASMUS+ KA153-YOU · TENERIFE 2027
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            GO ALL IN
          </span>
        </div>

        <div className="border-t border-dark-outline-variant/25 pt-3 flex flex-col items-start gap-1 text-left">
          <p className="font-body text-[0.6875rem] font-semibold tracking-wide text-dark-on-surface/28">
            &copy; 2027 Diana Demianets · All Rights Reserved
          </p>
          <p className="font-body text-[0.625rem] leading-relaxed text-dark-on-surface/20 w-full">
            All text, visual layout, design, code, and custom graphics on this website are the
            intellectual property of Diana Demianets. Permitted: viewing, sharing this link, and
            using the information for personal participant preparation or non-commercial partner
            coordination within the Empower &amp; Recharge project. Prohibited: copying, editing,
            republishing, redistributing, removing attribution, or reusing any part of the site,
            content, or design for commercial or unrelated projects without prior written
            permission.
          </p>
        </div>
      </div>
    </footer>
  );
}
