import { ArrowUp, ExternalLink, Mail } from 'lucide-react';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-dark-outline-variant">
          <BrandLogo size="md" tone="dark" />
          <EuCoFundedBadge />
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-body text-[15px] text-dark-on-surface-variant">
            Applicant Organization: ASOCIACIÓN EDUCATIVA VIDA Y VALORES DE CANARIAS (AVIVACAN · OID E10357553) · 2026
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://erasmus-plus.ec.europa.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-dark-on-surface hover:text-ochre transition-colors"
            >
              <span>Official Erasmus+ Page</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="mailto:empower.recharge@avivacan.org"
              className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-dark-on-surface hover:text-ochre transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AVIVACAN Contact</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-ochre hover:underline cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-dark-outline-variant text-dark-on-surface-variant">
          <span className="font-label text-xs tracking-widest uppercase">
            STEP INTO BALANCE
          </span>
          <span className="font-label text-xs tracking-widest uppercase text-ochre">
            ERASMUS+ KA153-YOU · TENERIFE 2026
          </span>
          <span className="font-label text-xs tracking-widest uppercase">
            GO ALL IN
          </span>
        </div>
      </div>
    </footer>
  );
}
