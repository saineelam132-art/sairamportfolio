"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const BALL_COUNT = 8;
const CENTER = 200;
const BALL_ORBIT_RADIUS = 148;
const BALL_RADIUS = 13;

function ballPositions() {
  return Array.from({ length: BALL_COUNT }, (_, i) => {
    const angle = (i / BALL_COUNT) * Math.PI * 2;
    return {
      cx: CENTER + BALL_ORBIT_RADIUS * Math.cos(angle),
      cy: CENTER + BALL_ORBIT_RADIUS * Math.sin(angle),
    };
  });
}

export default function BallBearing({
  size = 320,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const innerRotate = useTransform(scrollYProgress, [0, 1], [0, 1080]);
  const cageRotate = useTransform(scrollYProgress, [0, 1], [0, 420]);

  const balls = ballPositions();

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Decorative animated ball bearing cross-section that rotates as the page scrolls"
    >
      <svg viewBox="0 0 400 400" width={size} height={size} aria-hidden="true">
        <defs>
          <radialGradient id="raceShine" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1b2430" />
            <stop offset="100%" stopColor="#0d1117" />
          </radialGradient>
        </defs>

        {/* Outer race — fixed */}
        <circle cx={CENTER} cy={CENTER} r={182} fill="none" stroke="#28323f" strokeWidth={2} />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={172}
          fill="none"
          stroke="#3b82f6"
          strokeOpacity={0.55}
          strokeWidth={12}
        />
        <circle cx={CENTER} cy={CENTER} r={172} fill="none" stroke="#28323f" strokeWidth={1} />

        {/* Channel bed */}
        <circle cx={CENTER} cy={CENTER} r={130} fill="url(#raceShine)" stroke="#1b2430" strokeWidth={1} />

        {/* Inner race — rotates with scroll */}
        <motion.g style={prefersReducedMotion ? undefined : { rotate: innerRotate }}>
          <circle
            cx={CENTER}
            cy={CENTER}
            r={86}
            fill="none"
            stroke="#60a5fa"
            strokeOpacity={0.85}
            strokeWidth={11}
          />
          <circle cx={CENTER} cy={CENTER} r={64} fill="#131a24" stroke="#28323f" strokeWidth={2} />
          {/* Hub spokes to make rotation visible */}
          {[0, 90, 180, 270].map((deg) => (
            <line
              key={deg}
              x1={CENTER}
              y1={CENTER}
              x2={CENTER + 58 * Math.cos((deg * Math.PI) / 180)}
              y2={CENTER + 58 * Math.sin((deg * Math.PI) / 180)}
              stroke="#3b82f6"
              strokeWidth={3}
              strokeLinecap="round"
            />
          ))}
          <circle cx={CENTER} cy={CENTER} r={10} fill="#3b82f6" />
        </motion.g>

        {/* Ball cage — orbits at a different rate than the inner race */}
        <motion.g style={prefersReducedMotion ? undefined : { rotate: cageRotate }}>
          {balls.map((b, i) => (
            <circle
              key={i}
              cx={b.cx}
              cy={b.cy}
              r={BALL_RADIUS}
              fill="#c08552"
              stroke="#e3b688"
              strokeWidth={1.5}
            />
          ))}
        </motion.g>

        {prefersReducedMotion && (
          <>
            <line x1={200} y1={18} x2={200} y2={382} stroke="#3b82f6" strokeOpacity={0.3} strokeWidth={1} strokeDasharray="4 4" />
            <line x1={18} y1={200} x2={382} y2={200} stroke="#3b82f6" strokeOpacity={0.3} strokeWidth={1} strokeDasharray="4 4" />
          </>
        )}
      </svg>
    </div>
  );
}
