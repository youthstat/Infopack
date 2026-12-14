import { ASSETS } from '../../data/infopackData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md';
  tone?: 'light' | 'dark';
}

export function BrandLogo({ size = 'xs', tone = 'dark' }: BrandLogoProps) {
  const iconHeight = size === 'md' ? 'h-14' : size === 'sm' ? 'h-12' : 'h-11';
  const textSize = size === 'md' ? 'text-xs' : size === 'sm' ? 'text-[11px]' : 'text-[10px]';
  const titleColor = tone === 'dark' ? 'text-dark-on-surface' : 'text-light-on-surface';
  const subtitleColor = tone === 'dark' ? 'text-ochre' : 'text-light-primary';

  return (
    <div className="inline-flex items-center gap-3 shrink-0">
      <img
        src={ASSETS.projectLogo}
        alt="Empower and Recharge project emblem"
        className={`${iconHeight} w-auto object-contain shrink-0`}
      />
      <div
        className={`flex flex-col gap-1 font-label font-bold tracking-wider uppercase leading-none whitespace-nowrap ${textSize} ${titleColor}`}
      >
        <span className="inline-flex items-center gap-1.5">
          <span>EMPOWER</span>
          <span className="text-terracotta">&amp;</span>
        </span>
        <span className={subtitleColor}>RECHARGE</span>
      </div>
    </div>
  );
}

interface EuCoFundedBadgeProps {
  compact?: boolean;
}

export function EuCoFundedBadge({ compact = false }: EuCoFundedBadgeProps) {
  return (
    <div className="inline-flex items-center rounded-md bg-white px-2.5 py-1.5 shrink-0">
      <img
        src={ASSETS.erasmusLogo}
        alt="Co-funded by the Erasmus+ Programme of the European Union"
        className={`${compact ? 'h-7' : 'h-9'} w-auto object-contain block`}
      />
    </div>
  );
}
