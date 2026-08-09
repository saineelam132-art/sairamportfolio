import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { research } from "@/lib/content";

export default function Research() {
  return (
    <section id="research" className="py-20 sm:py-28">
      <SectionDivider label="Documentation" />
      <div className="container-portfolio mt-12">
        <Reveal>
          <div className="group mb-10 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">
              Research &amp; Publications
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-graphite-700 border-y border-graphite-700">
          {research.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6">
                <div>
                  <h3 className="font-heading text-base font-semibold text-ink-100 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.summary}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-blueprint-400">
                    {item.type}
                  </p>
                  <p className="mt-1 font-mono text-xs text-ink-700">{item.ref}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
