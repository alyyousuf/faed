import { ArrowLeft, Handshake, Info, ShieldCheck } from "lucide-react";
import { hero } from "@/data/content";
import { scrollToSection } from "@/lib/scroll";
import HeroIllustration from "./HeroIllustration";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-br from-navy via-[#12404a] to-primary text-white"
    >
      <div className="pattern-light absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -top-24 start-[-6rem] -z-10 h-80 w-80 rounded-full bg-lime/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 end-[-5rem] -z-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x grid items-center gap-8 pb-10 pt-24 sm:pt-28 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6 lg:pb-14 lg:pt-32">
        <div className="relative">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold text-lime backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
            {hero.badge}
          </p>
          <h1 id="hero-title" className="text-[2.15rem] font-black leading-[1.25] sm:text-5xl lg:text-[3.4rem]">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/90 sm:text-lg sm:leading-9">{hero.subtitle}</p>

          <p className="mt-6 max-w-2xl border-s-4 border-gold ps-4 text-[0.95rem] font-semibold leading-8 text-white/80 sm:text-base">
            {hero.statement}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#about"
              onClick={(e) => scrollToSection("about", e)}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-7 py-3 text-base font-extrabold text-navy shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#a6d32a]"
            >
              {hero.ctaPrimary}
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#partnership"
              onClick={(e) => scrollToSection("partnership", e)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/50 bg-white/5 px-7 py-3 text-base font-bold text-white transition hover:border-white hover:bg-white/15"
            >
              <Handshake className="h-5 w-5" aria-hidden="true" />
              {hero.ctaSecondary}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="مبادئ النموذج">
            {hero.principles.map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white/90 ring-1 ring-white/15"
              >
                <ShieldCheck className="h-4 w-4 text-lime" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] animate-float lg:max-w-none">
          <HeroIllustration />
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy/60 backdrop-blur">
        <p className="container-x flex items-start gap-2.5 py-3 text-sm font-medium leading-7 text-gold sm:items-center sm:justify-center sm:text-center">
          <Info className="mt-1.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
          <span>{hero.statusStrip}</span>
        </p>
      </div>
    </section>
  );
}
