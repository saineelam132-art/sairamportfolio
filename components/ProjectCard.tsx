import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({
  title,
  status,
  description,
  tags,
  url,
}: {
  title: string;
  status: string;
  description: string;
  tags: string[];
  url?: string;
}) {
  return (
    <div className="group relative border border-graphite-700 bg-graphite-800/30 p-6 transition-colors hover:bg-graphite-800/60">
      <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-blueprint-400 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-100" />
      <span className="absolute right-0 top-0 h-full w-px origin-top scale-y-0 bg-blueprint-400 transition-transform duration-500 delay-150 ease-out group-hover:scale-y-100 motion-reduce:transition-none motion-reduce:group-hover:scale-y-100" />
      <span className="absolute bottom-0 right-0 h-px w-full origin-right scale-x-0 bg-blueprint-400 transition-transform duration-500 delay-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-100" />
      <span className="absolute bottom-0 left-0 h-full w-px origin-bottom scale-y-0 bg-blueprint-400 transition-transform duration-500 delay-[450ms] ease-out group-hover:scale-y-100 motion-reduce:transition-none motion-reduce:group-hover:scale-y-100" />

      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-brass-400">{status}</p>
      <h3 className="mt-2 font-heading text-lg font-semibold text-ink-100">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-500">{description}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-graphite-600 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-500"
            >
              {tag}
            </span>
          ))}
        </div>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-blueprint-400 hover:text-blueprint-300"
          >
            View Live
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
