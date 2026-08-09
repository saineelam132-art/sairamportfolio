export default function CarIcon({ size = 30 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 40 64"
      width={size}
      height={size * 1.6}
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))" }}
    >
      <rect x="4" y="6" width="32" height="52" rx="12" fill="#c08552" stroke="#e3b688" strokeWidth={1.5} />
      <rect x="9" y="12" width="22" height="14" rx="4" fill="#0d1117" opacity={0.85} />
      <rect x="9" y="38" width="22" height="12" rx="4" fill="#0d1117" opacity={0.65} />
      <circle cx="20" cy="32" r="2.4" fill="#3b82f6" />
      <rect x="0" y="14" width="6" height="10" rx="2" fill="#131a24" />
      <rect x="34" y="14" width="6" height="10" rx="2" fill="#131a24" />
      <rect x="0" y="40" width="6" height="10" rx="2" fill="#131a24" />
      <rect x="34" y="40" width="6" height="10" rx="2" fill="#131a24" />
      <rect x="15" y="2" width="10" height="4" rx="2" fill="#60a5fa" />
    </svg>
  );
}
