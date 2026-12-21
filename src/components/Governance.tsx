import { BadgeCheck, Ban, Coins, Landmark, ShieldAlert, type LucideIcon } from "lucide-react";
import { governance } from "@/data/content";
import { LogoMark, Reveal, SectionHeading } from "./ui";

const icons: Record<string, LucideIcon> = { landmark: Landmark, coins: Coins, badge: BadgeCheck };

export default function Governance() {
  return (
    <section id="governance" aria-labelledby="governance-title" className="bg-warm py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={governance.eyebrow} title={governance.title} id="governance-title" />
          <Reveal delay={80}>
            <ul className="flex flex-wrap gap-3 text-sm font-semibold text-ink" aria-label="دليل الرموز">
              <li className="inline-flex items-center gap-2">
                <span className="h-4 w-7 rounded border-2 border-dashed border-gold-dark" aria-hidden="true" />
                {governance.legendProposed}
              </li>
              <li className="inline-flex items-center gap-2">
                <span className="h-4 w-7 rounded border-2 border-primary bg-primary-soft" aria-hidden="true" />
                {governance.legendConfirmed}
                <span className="rounded-full bg-navy px-2 py-0.5 text-xs font-bold text-white">{governance.legendNone}</span>
              </li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={60}>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink">{governance.intro}</p>
        </Reveal>

        {/* الأدوار الثلاثة */}
        <div className="mt-9">
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            {governance.roles.map((role, i) => {
              const Icon = icons[role.icon];
              return (
                <Reveal key={role.title} delay={i * 90}>
                  <article className="relative flex h-full flex-col rounded-2xl border-2 border-dashed border-gold-dark/60 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-5xl font-black leading-none text-mist" aria-hidden="true">
                        0{role.no}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-navy">
                      <span className="sr-only">الدور {role.no}: </span>
                      {role.title}
                    </h3>
                    <p className="mt-2 flex-1 leading-8 text-ink">{role.text}</p>
                    <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-gold-dark">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" aria-hidden="true" />
                      {role.status}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* موصلات إلى المنصة */}
          <div className="hidden grid-cols-3 gap-5 lg:grid" aria-hidden="true">
            {[0, 1, 2].map((n) => (
              <span key={n} className="mx-auto h-8 border-s-2 border-dashed border-primary/40" />
            ))}
          </div>
          <Reveal delay={150}>
            <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-l from-primary to-primary-dark px-6 py-5 text-center text-white shadow-lg shadow-primary/20 sm:flex-row sm:text-start lg:mt-0">
              <LogoMark className="h-12 w-12 shrink-0 rounded-xl ring-2 ring-white/30" />
              <p className="text-base font-bold leading-8 sm:text-lg">{governance.platformBar}</p>
            </div>
          </Reveal>
        </div>

        {/* قواعد الحوكمة */}
        <Reveal delay={100}>
          <div className="mt-8 rounded-2xl bg-navy p-6 text-white sm:p-8">
            <h3 className="mb-4 flex items-center gap-2.5 text-lg font-extrabold text-gold">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
              {governance.rulesTitle}
            </h3>
            <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
              {governance.rules.map((r) => (
                <li key={r} className="flex items-start gap-3 leading-8 text-white/90">
                  <Ban className="mt-1.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
