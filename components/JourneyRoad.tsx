"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import CarIcon from "@/components/CarIcon";

const MILESTONES = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "leadership", label: "Leadership" },
  { id: "writing", label: "Writing" },
];

const RAIL_WIDTH = 96;
const SEGMENTS = 6;

function buildRoadPath(height: number) {
  if (height <= 0) return "";
  const amp = RAIL_WIDTH * 0.3;
  const midX = RAIL_WIDTH / 2;
  let d = `M ${midX} 0`;
  for (let i = 1; i <= SEGMENTS; i++) {
    const y = (height * i) / SEGMENTS;
    const cy = (height * (i - 0.5)) / SEGMENTS;
    const cx = i % 2 === 1 ? midX - amp : midX + amp;
    d += ` Q ${cx} ${cy} ${midX} ${y}`;
  }
  return d;
}

type Stop = { id: string; label: string; x: number; y: number };

export default function JourneyRoad() {
  const prefersReducedMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const { scrollYProgress } = useScroll();

  const [height, setHeight] = useState(0);
  const [pathD, setPathD] = useState("");
  const [pathLength, setPathLength] = useState(0);
  const [stops, setStops] = useState<Stop[]>([]);

  useEffect(() => {
    function measure() {
      const h = wrapRef.current?.clientHeight ?? 0;
      setHeight(h);
      setPathD(buildRoadPath(h));
    }
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!pathRef.current || height === 0 || !pathD) return;
    const total = pathRef.current.getTotalLength();
    setPathLength(total);

    function computeStops() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0 || !pathRef.current) return;
      const next = MILESTONES.map((m) => {
        const el = document.getElementById(m.id);
        const fraction = el ? Math.min(1, Math.max(0, el.offsetTop / docHeight)) : 0;
        const pt = pathRef.current!.getPointAtLength(fraction * total);
        return { id: m.id, label: m.label, x: pt.x, y: pt.y };
      });
      setStops(next);
    }
    computeStops();
    window.addEventListener("resize", computeStops);
    const t = setTimeout(computeStops, 700);
    return () => {
      window.removeEventListener("resize", computeStops);
      clearTimeout(t);
    };
  }, [height, pathD]);

  const carX = useTransform(scrollYProgress, (v) => {
    if (!pathRef.current || pathLength === 0) return RAIL_WIDTH / 2;
    return pathRef.current.getPointAtLength(v * pathLength).x;
  });
  const carY = useTransform(scrollYProgress, (v) => {
    if (!pathRef.current || pathLength === 0) return 0;
    return pathRef.current.getPointAtLength(v * pathLength).y;
  });
  const carRotate = useTransform(scrollYProgress, (v) => {
    if (!pathRef.current || pathLength === 0) return 0;
    const eps = 2 / pathLength;
    const v1 = Math.max(0, Math.min(1, v - eps));
    const v2 = Math.max(0, Math.min(1, v + eps));
    const p1 = pathRef.current.getPointAtLength(v1 * pathLength);
    const p2 = pathRef.current.getPointAtLength(v2 * pathLength);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return 0;
    return (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  });

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed right-4 top-[11vh] z-30 hidden h-[76vh] xl:right-8 lg:block"
      aria-hidden="true"
      role="img"
      aria-label="Decorative road with a car marker that travels down it as you scroll, passing Experience, Projects, Research, Leadership and Writing"
    >
      <svg width={RAIL_WIDTH} height={height} className="overflow-visible">
        <defs>
          <linearGradient id="asphalt" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#11161d" />
            <stop offset="50%" stopColor="#262f3a" />
            <stop offset="100%" stopColor="#11161d" />
          </linearGradient>
        </defs>

        {/* soft ground shadow */}
        <path d={pathD} stroke="#000" strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.25} />
        {/* asphalt bed */}
        <path d={pathD} stroke="url(#asphalt)" strokeWidth={26} fill="none" strokeLinecap="round" />
        {/* subtle road-surface highlight + inner shade for depth */}
        <path d={pathD} stroke="#e8edf2" strokeWidth={24.5} fill="none" strokeLinecap="round" opacity={0.1} />
        <path d={pathD} stroke="#070a0e" strokeWidth={21} fill="none" strokeLinecap="round" opacity={0.45} />
        {/* white shoulder edges */}
        <path d={pathD} stroke="#d8dee6" strokeWidth={26.5} fill="none" strokeLinecap="round" opacity={0.5} />
        <path d={pathD} stroke="url(#asphalt)" strokeWidth={24} fill="none" strokeLinecap="round" />
        {/* center dashed lane marking */}
        <path
          d={pathD}
          stroke="#f5c86b"
          strokeWidth={1.6}
          strokeDasharray="6 8"
          fill="none"
          opacity={0.8}
        />
        <path ref={pathRef} d={pathD} fill="none" stroke="none" />

        {stops.map((s) => (
          <g key={s.id}>
            <circle cx={s.x} cy={s.y} r={6} fill="#0d1117" stroke="#60a5fa" strokeWidth={2} />
            <circle cx={s.x} cy={s.y} r={2} fill="#60a5fa" />
          </g>
        ))}
      </svg>

      {stops.map((s) => (
        <span
          key={s.id}
          className="absolute -translate-x-full -translate-y-1/2 whitespace-nowrap pr-3 font-mono text-[9px] uppercase tracking-[0.15em] text-ink-500"
          style={{ top: s.y, left: s.x }}
        >
          {s.label}
        </span>
      ))}

      {!prefersReducedMotion && pathLength > 0 && (
        <motion.div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: carX, top: carY, rotate: carRotate }}>
          <CarIcon />
        </motion.div>
      )}
    </div>
  );
}
