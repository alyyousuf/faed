import { Cpu, Info, Megaphone, Plus, Wrench, HandCoins, Users } from "lucide-react";
import { partnership } from "@/data/content";
import { budgetShares, currency, currencyFull, partnershipOptions, totalBudget } from "@/data/budget";
import { formatNumber } from "@/data/stats";
import { Counter, Reveal, SectionHeading } from "./ui";

const itemStyle = {
  tech: { bar: "bg-primary", dot: "bg-primary", Icon: Cpu },
  ops: { bar: "bg-gold", dot: "bg-gold", Icon: Wrench },
  marketing: { bar: "bg-navy", dot: "bg-navy", Icon: Megaphone },
} as const;

export default function Partnership() {
  const { fullAdoption, coSponsorship } = partnershipOptions;
  return (
    <section id="partnership" aria-labelledby="partnership-title" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow={partnership.eyebrow} title={partnership.title} id="partnership-title" />

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          {/* المبلغ الرئيسي */}
          <Reveal>
            <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-7 text-white sm:p-9">
              <div className="pattern-light absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-navy">
                  <HandCoins className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="flex flex-wrap items-baseline gap-x-3 leading-none">
                  <Counter value={totalBudget} className="text-5xl font-black sm:text-6xl" />
                  <span className="text-xl font-bold text-lime">{currencyFull}</span>
                </p>
                <p className="mt-4 text-lg font-semibold text-white/90">{partnership.fundingLabel}</p>
              </div>
            </div>
          </Reveal>

          {/* توزيع التمويل */}
          <Reveal delay={100}>
            <div className="h-full rounded-3xl border border-navy/10 bg-warm p-6 sm:p-8">
              <h3 className="mb-5 text-lg font-extrabold text-navy">{partnership.breakdownTitle}</h3>

              <div
                className="flex h-7 w-full overflow-hidden rounded-full bg-mist ring-1 ring-navy/10"
                role="img"
                aria-label={budgetShares.map((b) => `${b.label}: ${b.percent.toFixed(1)}%`).join("، ")}
              >
                {budgetShares.map((b) => (
                  <div
                    key={b.id}
                    className={`bar-fill h-full ${itemStyle[b.id].bar}`}
                    style={{ width: `${b.percent}%` }}
                    title={`${b.label} — ${b.percent.toFixed(1)}%`}
                  />
                ))}
              </div>

              <ul className="mt-6 space-y-3">
                {budgetShares.map((b) => {
                  const { dot, Icon } = itemStyle[b.id];
                  return (
                    <li key={b.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-white px-4 py-3 ring-1 ring-navy/10">
                      <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                      <Icon className="h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
                      <span className="min-w-0 flex-1 font-bold text-navy">{b.label}</span>
                      <span className="font-extrabold text-navy">
                        <bdi>{formatNumber(b.amount)}</bdi> <span className="text-sm font-bold text-ink">{currency}</span>
                      </span>
                      <span className="w-14 rounded-full bg-mist py-0.5 text-center text-sm font-extrabold text-primary" dir="ltr">
                        {b.percent.toFixed(1)}%
                      </span>
                    </li>
                  );
                })}
                <li className="flex items-center justify-between gap-3 border-t-2 border-navy/15 px-4 pt-3 font-extrabold text-navy">
                  <span>الإجمالي</span>
                  <span>
                    <bdi>{formatNumber(totalBudget)}</bdi> <span className="text-sm font-bold text-ink">{currency}</span>
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* خيارات الشراكة */}
        <h3 className="mb-4 mt-12 flex items-center gap-2.5 text-2xl font-extrabold text-navy">
          <Users className="h-6 w-6 text-primary" aria-hidden="true" />
          {partnership.optionsTitle}
        </h3>
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-primary bg-primary-soft p-6 sm:p-8">
              <div>
                <p className="text-sm font-extrabold text-primary">{partnership.optionA}</p>
                <h4 className="mt-1 text-2xl font-black text-navy">{fullAdoption.title}</h4>
              </div>
              <p className="mt-8 leading-none">
                <span className="text-4xl font-black text-primary sm:text-5xl"><bdi>{formatNumber(fullAdoption.amount)}</bdi></span>{" "}
                <span className="text-lg font-bold text-ink">{currency}</span>
              </p>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="h-full rounded-3xl border-2 border-navy/15 bg-white p-6 sm:p-8">
              <p className="text-sm font-extrabold text-gold-dark">{partnership.optionB}</p>
              <h4 className="mt-1 text-2xl font-black text-navy">{coSponsorship.title}</h4>
              <div className="mt-6 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
                <div className="rounded-2xl bg-mist p-5">
                  <p className="leading-none">
                    <span className="text-3xl font-black text-primary"><bdi>{formatNumber(coSponsorship.technicalOperational.amount)}</bdi></span>{" "}
                    <span className="text-base font-bold text-ink">{currency}</span>
                  </p>
                  <p className="mt-3 font-bold text-navy">{coSponsorship.technicalOperational.role}</p>
                </div>
                <div className="flex items-center justify-center" aria-label="و">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white" aria-hidden="true">
                    <Plus className="h-5 w-5" />
                  </span>
                </div>
                <div className="rounded-2xl bg-mist p-5">
                  <p className="leading-none">
                    <span className="text-3xl font-black text-navy"><bdi>{formatNumber(coSponsorship.media.amount)}</bdi></span>{" "}
                    <span className="text-base font-bold text-ink">{currency}</span>
                  </p>
                  <p className="mt-3 font-bold text-navy">{coSponsorship.media.role}</p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <p className="mt-6 flex items-start gap-2.5 rounded-xl border border-gold/50 bg-gold-soft px-4 py-3 text-sm font-semibold leading-7 text-gold-dark">
            <Info className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            {partnership.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
