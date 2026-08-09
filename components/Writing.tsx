import Image from "next/image";
import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { writing } from "@/lib/content";
import { BookOpen, Mic } from "lucide-react";

export default function Writing() {
  return (
    <section id="writing" className="py-20 sm:py-28">
      <SectionDivider label="Published Works" />
      <div className="container-portfolio mt-12">
        <Reveal>
          <div className="group mb-10 flex items-center gap-3">
            <GearIcon />
            <h2 className="font-heading text-2xl font-semibold text-ink-100 sm:text-3xl">Writing &amp; Podcast</h2>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col border border-graphite-600 bg-graphite-800/40 p-6 sm:p-8">
              <BookOpen className="h-6 w-6 text-blueprint-400" aria-hidden="true" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-brass-400">
                {writing.book.role}
              </p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink-100 sm:text-xl">
                {writing.book.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{writing.book.description}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col border border-graphite-600 bg-graphite-800/40 p-6 sm:p-8">
              <div className="relative mb-4 aspect-video w-full overflow-hidden border border-graphite-600 bg-graphite-900">
                <Image
                  src={writing.podcast.thumbnail}
                  alt={`${writing.podcast.title} thumbnail — ${writing.podcast.channel}`}
                  fill
                  sizes="(min-width: 640px) 480px, 90vw"
                  className="object-cover"
                />
              </div>
              <Mic className="h-6 w-6 text-blueprint-400" aria-hidden="true" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-brass-400">
                {writing.podcast.role}
              </p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink-100 sm:text-xl">
                {writing.podcast.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{writing.podcast.description}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
