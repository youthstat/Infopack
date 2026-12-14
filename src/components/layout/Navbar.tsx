import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_ITEMS } from '../../data/infopackData';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';

interface NavbarProps {
  activeSectionId: string;
}

export function Navbar({ activeSectionId }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-md border-b border-dark-outline-variant/60">
      <nav
        aria-label="Primary"
        className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-on-surface"
        >
          <BrandLogo size="xs" tone="dark" />
        </a>

        <div className="hidden lg:flex items-center gap-6 text-dark-on-surface">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`font-label text-[13px] font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-ochre'
                    : 'text-dark-on-surface hover:text-dark-secondary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <EuCoFundedBadge compact />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-6 py-4"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`rounded-md px-3 py-2.5 font-label text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-light-primary text-white'
                      : 'bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-dark-outline-variant sm:hidden">
            <EuCoFundedBadge compact />
          </div>
        </div>
      )}
    </div>
  );
}
