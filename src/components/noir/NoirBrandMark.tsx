import { useId } from 'react';

interface NoirBrandMarkProps {
  size?: number;
}

export function NoirBrandMark({ size = 32 }: NoirBrandMarkProps) {
  const gradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A47C2D" />
          <stop offset="48%" stopColor="#F4E5BF" />
          <stop offset="100%" stopColor="#B88E38" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="2"
        stroke={`url(#${gradId})`}
        strokeWidth="1.6"
      />
      <line x1="8" y1="9.5" x2="24" y2="9.5" stroke={`url(#${gradId})`} strokeWidth="1.5" />
      <line x1="11.5" y1="9.5" x2="11.5" y2="22.5" stroke={`url(#${gradId})`} strokeWidth="1.65" />
      <line x1="16" y1="9.5" x2="16" y2="22.5" stroke={`url(#${gradId})`} strokeWidth="1.65" />
      <line x1="20.5" y1="9.5" x2="20.5" y2="22.5" stroke={`url(#${gradId})`} strokeWidth="1.65" />
      <line x1="8" y1="22.5" x2="24" y2="22.5" stroke={`url(#${gradId})`} strokeWidth="1.5" />
    </svg>
  );
}
