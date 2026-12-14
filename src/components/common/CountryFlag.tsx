import type { CountryCode } from '../../types/infopack';

interface CountryFlagProps {
  code: CountryCode;
  className?: string;
}

export function CountryFlag({ code, className = 'h-4 w-6' }: CountryFlagProps) {
  const shared = `${className} rounded-sm shrink-0 border border-light-outline-variant/60`;

  switch (code) {
    case 'ES':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Spain flag">
          <rect width="30" height="5" y="0" fill="#AA151B" />
          <rect width="30" height="10" y="5" fill="#F1BF00" />
          <rect width="30" height="5" y="15" fill="#AA151B" />
          <rect width="3.5" height="5" x="6" y="7.5" rx="0.8" fill="#AA151B" />
        </svg>
      );
    case 'RO':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Romania flag">
          <rect width="10" height="20" x="0" fill="#002B7F" />
          <rect width="10" height="20" x="10" fill="#FCD116" />
          <rect width="10" height="20" x="20" fill="#CE1126" />
        </svg>
      );
    case 'UA':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Ukraine flag">
          <rect width="30" height="10" y="0" fill="#0057B7" />
          <rect width="30" height="10" y="10" fill="#FFD700" />
        </svg>
      );
    case 'GE':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Georgia flag">
          <rect width="30" height="20" fill="#FFFFFF" />
          <rect width="4" height="20" x="13" fill="#FF0000" />
          <rect width="30" height="4" y="8" fill="#FF0000" />
          <path d="M5.5 3.5h2v2h-2zM22.5 3.5h2v2h-2zM5.5 14.5h2v2h-2zM22.5 14.5h2v2h-2z" fill="#FF0000" />
        </svg>
      );
    case 'PL':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Poland flag">
          <rect width="30" height="10" y="0" fill="#FFFFFF" />
          <rect width="30" height="10" y="10" fill="#DC143C" />
        </svg>
      );
    case 'JO':
      return (
        <svg viewBox="0 0 30 20" className={shared} role="img" aria-label="Jordan flag">
          <rect width="30" height="6.67" y="0" fill="#000000" />
          <rect width="30" height="6.67" y="6.67" fill="#FFFFFF" />
          <rect width="30" height="6.67" y="13.33" fill="#007A3D" />
          <polygon points="0,0 14,10 0,20" fill="#CE1126" />
          <circle cx="4.8" cy="10" r="1.4" fill="#FFFFFF" />
        </svg>
      );
  }
}
