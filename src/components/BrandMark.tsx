interface BrandMarkProps {
  variant?: 'default' | 'inverted';
  size?: number;
}

export function BrandMark({ variant = 'default', size = 30 }: BrandMarkProps) {
  const strokeColor =
    variant === 'inverted'
      ? 'var(--color-text-on-authority)'
      : 'var(--color-accent-solid)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.75"
      />
      <line x1="8" y1="9.5" x2="24" y2="9.5" stroke={strokeColor} strokeWidth="1.5" />
      <line x1="11.5" y1="9.5" x2="11.5" y2="22.5" stroke={strokeColor} strokeWidth="1.75" />
      <line x1="16" y1="9.5" x2="16" y2="22.5" stroke={strokeColor} strokeWidth="1.75" />
      <line x1="20.5" y1="9.5" x2="20.5" y2="22.5" stroke={strokeColor} strokeWidth="1.75" />
      <line x1="8" y1="22.5" x2="24" y2="22.5" stroke={strokeColor} strokeWidth="1.5" />
    </svg>
  );
}
