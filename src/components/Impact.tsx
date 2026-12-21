import { Building, CalendarClock, CalendarRange, MapPinned, TriangleAlert, type LucideIcon } from "lucide-react";
import { impact } from "@/data/content";
import { cn } from "@/utils/cn";
import { Counter, Reveal, SectionHeading } from "./ui";

const icons: Record<string, LucideIcon> = {
  orgs: Building,
  regions: MapPinned,
  monthly: CalendarClock,
  yearly: CalendarRange,
};

export default function Impact() {
  const monthly = impact.targets.find((t) => t.id === "monthly")!.value;
  const yearly = impact.targets.find((t) => t.id === "yearly")!.value;
  const consistent = monthly * 12 === yearly;

  return (
    <section id="impact" aria-labelledby="impact-title" className="relative overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24">
      <div className="pattern-light absolute inset-0" aria-hidden="true" />
      <div className="absolute -top-32 end-0 h-80 w-80 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading eyebrow={impact.eyebrow} title={impact.title} id="impact-title" tone="dark" />

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {impact.targets.map((t, i) => {
            const Icon = icons[t.id];
            const featured = t.id === "orgs";
            return (
              <Reveal as="li" key={t.id} delay={i * 90}>
                <div
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-2xl border p-4 sm:p-6",
                    featured ? "border-lime/50 bg-primary" : "border-white/15 bg-white/[0.06] backdrop-blur",
                  )}
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", featured ? "bg-lime text-navy" : "bg-white/10 text-lime")}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-gold/60 px-2 py-0.5 text-[0.68rem] font-bold text-gold sm:text-xs">
                      مستهدف تخطيطي
                    </span>
                  </div>
                  <p className="text-4xl font-black leading-none sm:text-5xl">
                    <Counter value={t.value} />
                  </p>
                  <p className="mt-3 text-sm font-semibold leading-6 text-white/85 sm:text-base">{t.label}</p>
                  {t.id === "yearly" && consistent && (
                    <p className="mt-2 text-xs font-medium text-lime">
                      = {monthly} طلباً × 12 شهراً
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={100}>
          <div
            role="note"
            className="mt-8 flex items-start gap-4 rounded-2xl border-2 border-gold bg-gold/10 p-5 sm:p-6"
          >
            <TriangleAlert className="mt-1 h-7 w-7 shrink-0 text-gold" aria-hidden="true" />
            <p className="text-base font-bold leading-8 text-white sm:text-lg sm:leading-9">{impact.disclaimer}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
