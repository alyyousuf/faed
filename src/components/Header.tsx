import { useEffect, useRef, useState } from "react";
import { Menu, X, Handshake } from "lucide-react";
import { navItems } from "@/data/content";
import { settings } from "@/data/settings";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/utils/cn";
import { LogoMark } from "./ui";

export default function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;
  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    scrollToSection(id, e);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid ? "border-b border-navy/10 bg-warm/95 shadow-sm backdrop-blur-md" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={go("home")}
          className="flex items-center gap-2.5"
          aria-label={`${settings.siteName} — الرئيسية`}
        >
          <LogoMark className="h-10 w-10 shrink-0" />
          <span className={cn("text-2xl font-black leading-none transition-colors", solid ? "text-primary" : "text-white")}>
            {settings.siteName}
          </span>
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-lg px-2.5 py-2 text-[0.9rem] font-semibold transition-colors xl:px-3",
                      solid
                        ? isActive
                          ? "text-primary"
                          : "text-ink hover:text-primary"
                        : isActive
                          ? "text-white"
                          : "text-white/80 hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-0.5 origin-center rounded-full transition-transform duration-300",
                        solid ? "bg-primary" : "bg-lime",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={go("contact")}
            className={cn(
              "hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors xl:inline-flex",
              solid ? "bg-primary text-white hover:bg-primary-dark" : "bg-white text-primary hover:bg-lime-soft",
            )}
          >
            <Handshake className="h-4 w-4" aria-hidden="true" />
            كن شريكاً
          </a>
          <button
            ref={btnRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden",
              solid ? "text-navy hover:bg-mist" : "text-white hover:bg-white/10",
            )}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* قائمة الجوال */}
      <div
        id="mobile-menu"
        className={cn(
          "grid transition-[grid-template-rows] duration-300 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden" {...(!open ? { inert: true } : {})}>
          <nav aria-label="قائمة الجوال" className="container-x pb-5 pt-1">
            <ul className="grid gap-1 sm:grid-cols-2">
              {navItems.map((item, i) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-12 items-center gap-3 rounded-xl px-4 text-base font-bold transition-colors",
                        isActive ? "bg-primary-soft text-primary" : "text-navy hover:bg-mist",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold",
                          isActive ? "bg-primary text-white" : "bg-mist text-ink",
                        )}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              onClick={go("contact")}
              className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-base font-bold text-white hover:bg-primary-dark"
            >
              <Handshake className="h-5 w-5" aria-hidden="true" />
              التواصل بشأن الشراكة
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
