export default function SpecStat({
  value,
  label,
  accent = "blueprint",
}: {
  value: string;
  label: string;
  accent?: "blueprint" | "brass";
}) {
  const accentColor = accent === "brass" ? "text-brass-400" : "text-blueprint-400";

  return (
    <div className="relative border border-graphite-600 bg-graphite-800/60 px-4 pb-3 pt-4">
      <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-graphite-500" />
      <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-graphite-500" />
      <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-graphite-500" />
      <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-graphite-500" />
      <div className={`spec-value text-2xl font-semibold sm:text-3xl ${accentColor}`}>{value}</div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500">{label}</div>
    </div>
  );
}
