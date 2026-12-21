import { BadgeCheck, Building2, CircleCheck, Handshake, Users, type LucideIcon } from "lucide-react";
import { value } from "@/data/content";
import { Reveal, SectionHeading } from "./ui";

const icons: Record<string, LucideIcon> = {
  users: Users,
  building: Building2,
  badge: BadgeCheck,
  handshake: Handshake,
};

const accents = [
  { head: "bg-primary text-white", chip: "bg-white/15", check: "text-primary", ring: "hover:border-primary/50" },
  { head: "bg-navy text-white", chip: "bg-white/10", check: "text-navy", ring: "hover:border-navy/50" },
  { head: "bg-gold-dark text-white", chip: "bg-white/15", check: "text-gold-dark", ring: "hover:border-gold" },
  { head: "bg-lime text-navy", chip: "bg-navy/10", check: "text-primary", ring: "hover:border-lime" },
];

export default function StakeholderValue() {
  return (
    <section id="value" aria-labelledby="value-title" className="bg-mist py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow={value.eyebrow} title={value.title} id="value-title" />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {value.panels.map((panel, i) => {
            const Icon = icons[panel.icon];
            const a = accents[i];
            return (
              <Reveal key={panel.title} delay={i * 80}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl ${a.ring}`}
                >
                  <header className={`flex items-center gap-3 px-5 py-4 ${a.head}`}>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${a.chip}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-extrabold">{panel.title}</h3>
                  </header>
                  <ul className="flex-1 space-y-3 p-5">
                    {panel.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.95rem] font-medium leading-7 text-navy">
                        <CircleCheck className={`mt-1 h-5 w-5 shrink-0 ${a.check}`} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
