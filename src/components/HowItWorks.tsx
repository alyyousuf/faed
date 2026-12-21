import { ClipboardCheck, ListChecks, ScanSearch, Send, Info } from "lucide-react";
import { how } from "@/data/content";
import { cn } from "@/utils/cn";
import { Reveal, SectionHeading } from "./ui";

const stepIcons = [ScanSearch, ListChecks, Send, ClipboardCheck];

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-primary/30 to-transparent" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading eyebrow={how.eyebrow} title={how.title} id="how-title" align="center" />

        <ol className="mt-12 grid gap-8 lg:grid-cols-4 lg:gap-6">
          {how.steps.map((step, i) => {
            const Icon = stepIcons[i];
            const last = i === how.steps.length - 1;
            return (
              <Reveal as="li" key={step.title} delay={i * 110} className="relative flex gap-4 lg:block lg:text-center">
                {/* موصل: عمودي للجوال، أفقي للشاشات الكبيرة (يسير من اليمين إلى اليسار) */}
                {!last && (
                  <>
                    <span
                      className="absolute start-7 top-16 -bottom-8 border-s-2 border-dashed border-primary/30 lg:hidden"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute top-7 hidden h-0 w-[calc(100%-3rem)] start-[calc(50%+2rem)] border-t-2 border-dashed border-primary/30 lg:block"
                      aria-hidden="true"
                    />
                  </>
                )}
                <span
                  className={cn(
                    "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl font-black text-white shadow-lg ring-4 ring-white lg:mx-auto",
                    last ? "bg-gold-dark shadow-gold/30" : "bg-primary shadow-primary/30",
                  )}
                >
                  <span className="sr-only">الخطوة </span>
                  {i + 1}
                </span>
                <div className="flex-1 rounded-2xl border border-navy/10 bg-warm p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg lg:mt-5 lg:h-[calc(100%-4.25rem)]">
                  <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-extrabold text-navy">{step.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-7 text-ink">{step.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={120}>
          <p className="mx-auto mt-10 flex max-w-4xl items-start gap-3 rounded-2xl border border-dashed border-gold bg-gold-soft px-5 py-4 text-sm font-semibold leading-7 text-gold-dark sm:text-base">
            <Info className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
            {how.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
