import { NAV_ITEMS } from '../../data/infopackData';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';

interface NavbarProps {
  activeSectionId: string;
}

export function Navbar({ activeSectionId }: NavbarProps) {
  const handleLinkClick = (href: string) => {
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
        className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-3"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-on-surface"
        >
          <BrandLogo size="xs" tone="dark" />
        </a>

        <div className="flex items-center justify-center gap-3 md:gap-4 lg:gap-6 text-dark-on-surface min-w-0">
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
                className={`font-label text-[0.875rem] font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 shrink-0 ${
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

        <div className="flex items-center shrink-0">
          <EuCoFundedBadge compact />
        </div>
      </nav>
    </div>
  );
}
