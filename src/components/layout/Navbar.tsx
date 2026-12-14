import {
  Backpack,
  Building2,
  Bus,
  Compass,
  Mail,
  Palmtree,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NAV_ITEMS } from '../../data/infopackData';
import { BrandLogo, EuCoFundedBadge } from '../common/BrandLogo';
import { PWAInstallButton } from '../common/PWAInstallButton';

interface NavbarProps {
  activeSectionId: string;
}

const MOBILE_NAV_STICKERS: Record<
  string,
  { Icon: LucideIcon; bgClass: string; iconClass: string }
> = {
  why: {
    Icon: Compass,
    bgClass: 'bg-terracotta',
    iconClass: 'text-white',
  },
  participants: {
    Icon: Users,
    bgClass: 'bg-ochre',
    iconClass: 'text-obsidian',
  },
  venue: {
    Icon: Building2,
    bgClass: 'bg-ocean-blue',
    iconClass: 'text-white',
  },
  travel: {
    Icon: Bus,
    bgClass: 'bg-emerald-600',
    iconClass: 'text-white',
  },
  explore: {
    Icon: Palmtree,
    bgClass: 'bg-sky-500',
    iconClass: 'text-white',
  },
  'good-to-know': {
    Icon: Backpack,
    bgClass: 'bg-amber-600',
    iconClass: 'text-white',
  },
  contact: {
    Icon: Mail,
    bgClass: 'bg-light-secondary',
    iconClass: 'text-white',
  },
};

export function Navbar({ activeSectionId }: NavbarProps) {
  const handleLinkClick = (href: string) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-md border-b border-dark-outline-variant/60 pt-[env(safe-area-inset-top)]">
        <nav
          aria-label="Primary"
          className="max-w-6xl mx-auto px-4 py-2.5 md:py-2 flex items-center justify-between gap-2 md:gap-3"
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

          <PWAInstallButton />

          <div className="hidden md:flex items-center justify-center gap-4 lg:gap-6 text-dark-on-surface min-w-0">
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

      {/* Mobile-only Floating Sticker Navigation Dock with Full Section Names */}
      <nav
        aria-label="Mobile section switcher"
        className="md:hidden fixed bottom-[max(0.625rem,env(safe-area-inset-bottom))] inset-x-2 z-40 rounded-2xl bg-dark-surface/94 backdrop-blur-lg border border-dark-outline-variant/80 shadow-[0_12px_32px_rgba(0,0,0,0.65)] px-1 py-2"
      >
        <div className="grid grid-cols-7 gap-0.5 items-stretch w-full">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.id;
            const sticker = MOBILE_NAV_STICKERS[item.id] ?? {
              Icon: Compass,
              bgClass: 'bg-terracotta',
              iconClass: 'text-white',
            };
            const StickerIcon = sticker.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`min-w-0 flex flex-col items-center justify-start gap-1 rounded-xl px-0.5 py-1.5 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-ochre/18 ring-1 ring-ochre/80 scale-[1.02]'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-white shadow-[0_3px_10px_rgba(0,0,0,0.45)] transition-transform shrink-0 ${
                    sticker.bgClass
                  } ${isActive ? '-rotate-3 scale-105' : 'rotate-2'}`}
                >
                  <StickerIcon className={`h-4 w-4 ${sticker.iconClass}`} aria-hidden="true" />
                </span>
                <span
                  className={`font-label text-[0.9rem] font-bold leading-[1.15] tracking-tight text-center w-full whitespace-normal ${
                    isActive ? 'text-ochre' : 'text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
