interface HighwayShieldProps {
  label?: string;
  className?: string;
}

export function HighwayShield({ label = '161', className = 'h-9 w-9' }: HighwayShieldProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {/* Classic US Interstate Shield Silhouette */}
      <path
        d="M10 10C10 8.5 11.2 7.5 12.7 7.5H51.3C52.8 7.5 54 8.5 54 10V18H10V10Z"
        fill="#E1251B"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <path
        d="M10 18H54V33C54 46 43 54.5 32 58C21 54.5 10 46 10 33V18Z"
        fill="#006B54"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Barlow Condensed, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="-0.5"
      >
        {label}
      </text>
    </svg>
  );
}
