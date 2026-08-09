export default function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="container-portfolio" aria-hidden="true">
      <div className="flex items-center gap-3 py-2 text-graphite-500">
        <span className="h-2 w-px bg-blueprint-500/40" />
        <div className="relative flex-1">
          <div className="h-px w-full bg-gradient-to-r from-blueprint-500/40 via-graphite-600 to-transparent" />
          <div
            className="absolute inset-0 h-px w-full opacity-60"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(96,165,250,0.15) 6px, rgba(96,165,250,0.15) 7px)",
            }}
          />
        </div>
        {label && <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-graphite-500">{label}</span>}
        <span className="h-2 w-px bg-blueprint-500/40" />
      </div>
    </div>
  );
}
