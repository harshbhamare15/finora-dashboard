export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-label="Finora"
    >
      <defs>
        <linearGradient
          id="finora-g"
          x1="6"
          y1="4"
          x2="42"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3be39b" />
          <stop offset="1" stopColor="#0f9d62" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#finora-g)" />
      <path
        d="M15 35V15h14"
        stroke="#04110b"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 25h9"
        stroke="#04110b"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M24 35l6-7 4 3.5 5-7"
        stroke="#04110b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M35 24.5h4v4"
        stroke="#04110b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}
