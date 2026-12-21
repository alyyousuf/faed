import { Boxes, PiggyBank, Quote, Recycle, Ban, type LucideIcon } from "lucide-react";
import { returns } from "@/data/content";
import { Reveal, SectionHeading } from "./ui";

const icons: Record<string, LucideIcon> = { package: Boxes, piggy: PiggyBank, recycle: Recycle };

export default function Returns() {
  return (
    <section id="returns" aria-labelledby="returns-title" className="bg-mist py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={returns.eyebrow} title={returns.title} id="returns-title" />
          <Reveal delay={80}>
            <p className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white">
              <Ban className="h-4 w-4 text-lime" aria-hidden="true" />
              {returns.noCommission}
            </p>
          </Reveal>
        </div>
        <Reveal delay={60}>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink">{returns.intro}</p>
        </Reveal>

        <ol className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {returns.items.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal as="li" key={item.no} delay={i * 90}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span
                    className="absolute -top-2 end-4 text-7xl font-black leading-none text-mist transition-colors group-hover:text-lime-soft"
                    dir="ltr"
                    aria-hidden="true"
                  >
                    {item.no}
                  </span>
                  <span className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="relative text-lg font-extrabold text-navy">
                    <span className="sr-only">المسار {item.no}: </span>
                    {item.title}
                  </h3>
                  <p className="relative mt-2 leading-8 text-ink">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={100}>
          <figure className="mt-8 rounded-2xl border-s-4 border-gold bg-white p-6 shadow-sm sm:p-8">
            <Quote className="mb-3 h-7 w-7 text-gold" aria-hidden="true" />
            <blockquote className="text-lg font-bold leading-9 text-navy sm:text-xl sm:leading-10">{returns.statement}</blockquote>
            <figcaption className="mt-3 text-sm font-medium text-ink">{returns.measureNote}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
