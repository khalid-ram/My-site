import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Award, CalendarDays } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { PageHero, ContactCTA } from "@/components/sections/shared";
import { Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion";
import { formatLearningDate, sortedLearnings } from "@/data/learnings";

export const metadata: Metadata = pageMeta({
  title: "Learnings",
  description: "Courses and certifications Khaled Ramadan has completed in product management, discovery, analytics and agile.",
  path: "/learnings",
});

export default function LearningsPage() {
  const items = sortedLearnings();
  return (
    <>
      <PageHero title="Learnings" description={<p>Courses and certifications I&apos;ve completed to keep growing as a product manager.</p>} />

      <Section spacing="compact" labelledBy="learnings-list" className="pb-20 md:pb-28">
        <h2 id="learnings-list" className="sr-only">
          Certifications
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l, i) => (
            <Reveal
              as="li"
              key={l.title}
              delay={(i % 3) * 0.05}
              className="flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white"
            >
              {l.image ? (
                <a
                  href={l.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[4/3] border-b border-line bg-blue-50"
                >
                  <Image src={l.image} alt={`${l.title} certificate`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-contain p-3" />
                  <span className="sr-only"> (opens full size in a new tab)</span>
                </a>
              ) : null}
              <div className="flex flex-1 flex-col p-6">
                {!l.image && (
                  <span className="mb-4 grid size-10 place-items-center rounded-full bg-blue-50 text-accent">
                    <Award aria-hidden className="size-5" />
                  </span>
                )}
                <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">{l.title}</h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                  <span className="font-medium text-accent">{l.issuer}</span>
                  {l.date && (
                    <>
                      <span aria-hidden>·</span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays aria-hidden className="size-3.5" />
                        <time dateTime={l.date}>{formatLearningDate(l.date)}</time>
                      </span>
                    </>
                  )}
                </p>
                {l.description && <p className="mt-3 leading-relaxed text-muted">{l.description}</p>}
                {l.link && (
                  <a
                    href={l.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-accent hover:text-accent-strong"
                  >
                    View certificate
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <ContactCTA />
    </>
  );
}
