import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { leadership, leadershipOrg } from "@/lib/content";

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 sm:py-28">
      <SectionDivider label="Chain of Command" />
      <div className="container-portfolio mt-12">
        <Reveal>
          <div className="group mb-8 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">Leadership</h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <div className="font-mono text-sm font-semibold text-blueprint-400">{leadershipOrg.name}</div>
            <span className="h-1 w-1 rounded-full bg-graphite-500" aria-hidden="true" />
            <div className="text-sm text-ink-500">{leadershipOrg.chapter}</div>
          </div>
          <p className="-mt-6 mb-8 font-mono text-xs text-ink-700">{leadershipOrg.tenure}</p>
        </Reveal>

        <div className="border-l border-graphite-600 pl-6 sm:pl-8">
          {leadership.map((role, i) => (
            <Reveal key={role.role} delay={i * 0.08}>
              <div className="relative pb-10 last:pb-0">
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-blueprint-400 bg-graphite-900 sm:-left-[39px]" />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold text-ink-100">{role.role}</h3>
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-500">
                    {role.period}
                    {role.mode ? ` · ${role.mode}` : ""}
                  </p>
                </div>

                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-brass-400">
                  {role.skill}
                </p>

                <ul className="mt-4 space-y-2">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-300">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-500" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
