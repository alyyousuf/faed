import { Check, Eye, Info, Target, X, Feather } from "lucide-react";
import { about } from "@/data/content";
import { Reveal, SectionHeading } from "./ui";

export default function About() {
  const m = about.model;
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-mist py-16 sm:py-20 lg:py-24">
      <div className="pattern-dark absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <SectionHeading eyebrow={about.eyebrow} title={about.title} id="about-title" />
            <Reveal delay={80}>
              <p className="mt-5 text-lg leading-9 text-ink sm:text-xl sm:leading-10">{about.description}</p>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={60}>
              <article className="h-full rounded-2xl border border-primary/15 bg-white p-5 shadow-sm">
                <h3 className="mb-2 flex items-center gap-2.5 text-lg font-extrabold text-primary">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {about.visionTitle}
                </h3>
                <p className="leading-8 text-ink">{about.vision}</p>
              </article>
            </Reveal>
            <Reveal delay={140}>
              <article className="h-full rounded-2xl border border-gold/40 bg-white p-5 shadow-sm">
                <h3 className="mb-2 flex items-center gap-2.5 text-lg font-extrabold text-gold-dark">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-soft">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {about.missionTitle}
                </h3>
                <p className="leading-8 text-ink">{about.mission}</p>
              </article>
            </Reveal>
          </div>
        </div>

        {/* النموذج التشغيلي */}
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-3xl bg-navy text-white shadow-xl shadow-navy/20">
            <div className="relative border-b border-white/10 bg-gradient-to-l from-primary to-navy-soft px-6 py-6 sm:px-9 sm:py-8">
              <div className="pattern-light absolute inset-0" aria-hidden="true" />
              <div className="relative flex flex-wrap items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime text-navy">
                  <Feather className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-lime">{m.eyebrow}</p>
                  <h3 className="text-2xl font-black sm:text-3xl">{m.title}</h3>
                </div>
              </div>
            </div>

            <div className="grid gap-px bg-white/10 md:grid-cols-2">
              <div className="bg-navy p-6 sm:p-8">
                <h4 className="mb-4 text-lg font-extrabold text-white/90">{m.doesNotTitle}</h4>
                <ul className="space-y-3">
                  {m.doesNot.map((t) => (
                    <li key={t} className="flex items-center gap-3 text-white/85">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f0a29a]/15 text-[#f4b1aa] ring-1 ring-[#f4b1aa]/40">
                        <X className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-navy-soft p-6 sm:p-8">
                <h4 className="mb-4 text-lg font-extrabold text-lime">{m.doesTitle}</h4>
                <ul className="space-y-3">
                  {m.does.map((t) => (
                    <li key={t} className="flex items-center gap-3 font-semibold text-white">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-navy">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="flex items-start gap-2.5 border-t border-white/10 bg-black/20 px-6 py-4 text-sm font-medium leading-7 text-gold sm:px-9">
              <Info className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              {m.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
