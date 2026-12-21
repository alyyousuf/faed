import { useEffect, useState } from "react";
import { sectionOrder, sectionToNav } from "@/data/content";

/** يحدد عنصر التنقل النشط بحسب القسم الظاهر حالياً */
export function useActiveSection(): string {
  const [active, setActive] = useState("home");

  useEffect(() => {
    let frame = 0;
    const compute = () => {
      frame = 0;
      const line = window.scrollY + 140;
      let current = "home";
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= line) current = id;
      }
      // عند نهاية الصفحة نثبّت آخر قسم
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "contact";
      }
      setActive(sectionToNav[current] ?? "home");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}
