import Image from "next/image";
import GearIcon from "@/components/GearIcon";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import { writing } from "@/lib/content";
import { ArrowUpRight, BookOpen, Mic } from "lucide-react";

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
            <div className="group flex h-full flex-col border border-graphite-600 bg-graphite-800/40 p-6 sm:p-8 transition-colors hover:border-graphite-500">
              <div className="relative mb-4 aspect-[3/4] w-full max-w-[200px] overflow-hidden border border-graphite-600 bg-graphite-900 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-0.5">
                <Image
                  src={writing.book.cover}
                  alt={`${writing.book.title} — book cover`}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/50 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <BookOpen className="h-6 w-6 text-blueprint-400" aria-hidden="true" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-brass-400">
                {writing.book.role}
              </p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink-100 sm:text-xl">
                {writing.book.title}
              </h3>
              <p className="text-sm text-ink-700">{writing.book.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{writing.book.description}</p>

              <a
                href={writing.book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-1.5 border border-graphite-600 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-300 transition-colors hover:border-blueprint-400 hover:text-blueprint-300"
              >
                View on Amazon
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="group flex h-full flex-col border border-graphite-600 bg-graphite-800/40 p-6 sm:p-8 transition-colors hover:border-graphite-500">
              <div className="relative mb-4 aspect-video w-full overflow-hidden border border-graphite-600 bg-graphite-900 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-0.5">
                <Image
                  src={writing.podcast.thumbnail}
                  alt={`${writing.podcast.title} thumbnail — ${writing.podcast.channel}`}
                  fill
                  sizes="(min-width: 640px) 480px, 90vw"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/40 via-transparent to-transparent"
                  aria-hidden="true"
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

              <a
                href={writing.podcast.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-1.5 border border-graphite-600 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-300 transition-colors hover:border-blueprint-400 hover:text-blueprint-300"
              >
                Watch on YouTube
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
