import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SpecStat from "@/components/SpecStat";
import { aboutStats, profile, skills } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-portfolio">
        <Reveal>
          <div className="group mb-10 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">About</h2>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="text-balance text-base leading-relaxed text-ink-300 sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {aboutStats.map((stat) => (
                <SpecStat key={stat.label} value={stat.value} label={stat.label} accent={stat.accent} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-graphite-600 bg-graphite-800/40 p-6">
              <p className="section-label mb-5">Technical Skills</p>
              <div className="space-y-5">
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-brass-400">
                      {category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded-sm border border-graphite-600 bg-graphite-900/60 px-2.5 py-1 text-xs text-ink-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
