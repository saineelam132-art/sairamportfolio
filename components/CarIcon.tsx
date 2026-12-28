export default function CarIcon({ size = 26 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 40 72"
      width={size}
      height={size * 1.8}
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.55))" }}
    >
      {/* contact shadow */}
      <ellipse cx="20" cy="64" rx="13" ry="4" fill="#000" opacity={0.3} />

      {/* rear bumper */}
      <rect x="7" y="56" width="26" height="6" rx="2.5" fill="#8a4a24" />
      {/* body shell — tapers at the nose, rounds at the tail */}
      <path
        d="M11 60
           C 8 60 6.5 57 6.5 52
           L 6.5 30
           C 6.5 22 8 15 11.5 10
           C 14.5 5.2 17 3 20 3
           C 23 3 25.5 5.2 28.5 10
           C 32 15 33.5 22 33.5 30
           L 33.5 52
           C 33.5 57 32 60 29 60
           Z"
        fill="#d9915c"
        stroke="#f2c69a"
        strokeWidth={1.2}
      />
      {/* hood crease */}
      <path d="M20 6 L20 20" stroke="#b8703f" strokeWidth={1} opacity={0.6} />
      {/* windshield */}
      <path d="M12.5 22 C 13.5 16.5 16 12.5 20 12.5 C 24 12.5 26.5 16.5 27.5 22 Z" fill="#0d1117" opacity={0.9} />
      {/* roof */}
      <rect x="11" y="24" width="18" height="18" rx="5" fill="#0d1117" opacity={0.78} />
      {/* rear window */}
      <path d="M12.5 44 C 13.5 49 16 52.5 20 52.5 C 24 52.5 26.5 49 27.5 44 Z" fill="#0d1117" opacity={0.85} />
      {/* side mirrors */}
      <rect x="4.5" y="20" width="3" height="4.5" rx="1.2" fill="#8a4a24" />
      <rect x="32.5" y="20" width="3" height="4.5" rx="1.2" fill="#8a4a24" />
      {/* center ridge */}
      <line x1="20" y1="24" x2="20" y2="42" stroke="#f2c69a" strokeWidth={0.8} opacity={0.4} />

      {/* wheels */}
      <rect x="1.5" y="16" width="5.5" height="11" rx="2.4" fill="#131a24" />
      <rect x="33" y="16" width="5.5" height="11" rx="2.4" fill="#131a24" />
      <rect x="1.5" y="42" width="5.5" height="12" rx="2.4" fill="#131a24" />
      <rect x="33" y="42" width="5.5" height="12" rx="2.4" fill="#131a24" />

      {/* headlights */}
      <ellipse cx="14.5" cy="7.5" rx="2.4" ry="1.8" fill="#fde68a" />
      <ellipse cx="25.5" cy="7.5" rx="2.4" ry="1.8" fill="#fde68a" />
      {/* taillights */}
      <rect x="8.5" y="57" width="4" height="2.6" rx="1" fill="#ef4444" />
      <rect x="27.5" y="57" width="4" height="2.6" rx="1" fill="#ef4444" />
    </svg>
  );
}
