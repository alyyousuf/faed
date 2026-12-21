import { Armchair, BookOpenText, Laptop, ShieldCheck, Shirt, Utensils, WashingMachine, type LucideIcon } from "lucide-react";
import { categories, categoriesNote, type CategoryIcon } from "@/data/categories";
import { categoriesSection } from "@/data/content";
import { Reveal, SectionHeading } from "./ui";

const icons: Record<CategoryIcon, LucideIcon> = {
  shirt: Shirt,
  sofa: Armchair,
  appliance: WashingMachine,
  laptop: Laptop,
  food: Utensils,
  paper: BookOpenText,
};

export default function Categories() {
  return (
    <section id="categories" aria-labelledby="categories-title" className="bg-warm py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow={categoriesSection.eyebrow} title={categoriesSection.title} id="categories-title" />
          <Reveal delay={80}>
            <p className="max-w-md text-base leading-8 text-ink">{categoriesSection.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {categories.map((cat, i) => {
            const Icon = icons[cat.icon];
            return (
              <Reveal as="li" key={cat.no} delay={(i % 3) * 80}>
                <article className="group relative flex h-full gap-4 overflow-hidden rounded-2xl border border-navy/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
                  <span
                    className="absolute -bottom-5 end-3 select-none text-7xl font-black leading-none text-mist transition-colors group-hover:text-primary-soft"
                    aria-hidden="true"
                    dir="ltr"
                  >
                    {cat.no}
                  </span>
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" strokeWidth={1.8} />
                  </span>
                  <div className="relative">
                    <p className="text-xs font-extrabold text-gold-dark">
                      <span className="sr-only">الصنف </span>
                      {cat.no}
                    </p>
                    <h3 className="text-[1.05rem] font-extrabold leading-snug text-navy">{cat.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink">{cat.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={100}>
          <p className="mt-8 flex items-start gap-3 rounded-2xl border border-primary/25 bg-primary-soft px-5 py-4 text-base font-bold leading-8 text-primary-dark sm:items-center">
            <ShieldCheck className="mt-1.5 h-6 w-6 shrink-0 sm:mt-0" aria-hidden="true" />
            {categoriesNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
