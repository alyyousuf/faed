import { Flag, Lightbulb } from "lucide-react";
import { footer, navItems } from "@/data/content";
import { settings } from "@/data/settings";
import { scrollToSection } from "@/lib/scroll";
import { LogoMark } from "./ui";

export default function Footer() {
  return (
    <footer className="bg-navy text-white" aria-labelledby="footer-title">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <a href="#home" onClick={(e) => scrollToSection("home", e)} className="inline-flex items-center gap-3" aria-label="فائض — العودة إلى الأعلى">
            <LogoMark className="h-12 w-12" />
            <span id="footer-title" className="text-3xl font-black">
              {settings.siteName}
            </span>
          </a>
          <p className="mt-4 max-w-sm text-lg font-bold leading-9 text-white/90">{footer.tagline}</p>
          <ul className="mt-5 space-y-2 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-lime" aria-hidden="true" />
              <span>
                {footer.owner}: <strong className="font-bold text-white">{settings.projectOwner}</strong>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Flag className="h-4 w-4 text-lime" aria-hidden="true" />
              <span>
                {footer.scope}: <strong className="font-bold text-white">{settings.country}</strong>
              </span>
            </li>
          </ul>
        </div>

        <nav aria-label="روابط التذييل">
          <h2 className="mb-4 text-base font-extrabold text-gold">{footer.linksTitle}</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={(e) => scrollToSection(item.id, e)} className="link-underline inline-block py-1 text-white/85 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={(e) => scrollToSection("contact", e)} className="link-underline inline-block py-1 text-white/85 hover:text-white">
                التواصل بشأن الشراكة
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-base font-extrabold text-gold">{footer.statusTitle}</h2>
          <p className="rounded-xl border border-gold/40 bg-gold/10 p-4 font-semibold leading-8 text-white">{footer.status}</p>
          <p className="mt-3 text-xs leading-6 text-white/65">{footer.disclaimer}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container-x py-5 text-center text-sm text-white/70">
          © {settings.copyrightYear} {settings.siteName} — {footer.rights}.
        </p>
      </div>
    </footer>
  );
}
