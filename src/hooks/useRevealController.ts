import { useEffect } from "react";

/**
 * يدير ظهور العناصر [data-reveal] عند التمرير بمراقب واحد.
 * - العناصر الظاهرة أصلاً تُعرض فوراً دون وميض.
 * - مهلة أمان: بعد ثوانٍ يُعرض كل المحتوى المتبقي، فلا يبقى شيء مخفياً أبداً.
 */
export function useRevealController() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }

    const vh = window.innerHeight;
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.95) el.setAttribute("data-in", "");
    });
    root.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    items.forEach((el) => {
      if (!el.hasAttribute("data-in")) io.observe(el);
    });

    const failsafe = window.setTimeout(() => {
      items.forEach((el) => el.setAttribute("data-in", ""));
      io.disconnect();
    }, 3500);

    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
      root.classList.remove("js-reveal");
    };
  }, []);
}
