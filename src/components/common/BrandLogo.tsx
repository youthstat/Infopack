import { ASSETS } from '../../data/infopackData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md';
  tone?: 'light' | 'dark';
}

export function BrandLogo({ size = 'xs', tone = 'dark' }: BrandLogoProps) {
  const iconHeight =
    size === 'md' ? 'h-12' : size === 'sm' ? 'h-12 md:h-11' : 'h-12 md:h-10';
  const textSize =
    size === 'md'
      ? 'text-[0.6875rem]'
      : size === 'sm'
        ? 'text-[0.6875rem] md:text-[0.625rem]'
        : 'text-[0.6875rem] md:text-[0.5625rem]';
  const titleColor = tone === 'dark' ? 'text-dark-on-surface' : 'text-light-on-surface';
  const subtitleColor = tone === 'dark' ? 'text-ochre' : 'text-light-primary';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <img
        src={ASSETS.projectLogo}
        alt="Empower and Recharge project emblem"
        decoding="async"
        className={`${iconHeight} w-auto object-contain shrink-0`}
      />
      <div
        className={`flex flex-col gap-0.5 font-label font-bold tracking-wider uppercase leading-none whitespace-nowrap ${textSize} ${titleColor}`}
      >
        <span className="inline-flex items-center gap-1">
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
    <div className="inline-flex items-center rounded bg-white px-2.5 py-1 md:px-2 md:py-0.5 shrink-0">
      <img
        src={ASSETS.erasmusLogo}
        alt="Co-funded by the Erasmus+ Programme of the European Union"
        decoding="async"
        className={`${compact ? 'h-8 md:h-6' : 'h-9 md:h-8'} w-auto object-contain block`}
      />
    </div>
  );
}
