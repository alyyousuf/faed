/** تمرير سلس إلى قسم مع تحديث الرابط (بدون إعادة تحميل) ونقل التركيز لإمكانية الوصول */
export function scrollToSection(id: string, e?: { preventDefault: () => void }) {
  const el = document.getElementById(id);
  if (!el) return;
  e?.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  try {
    history.replaceState(null, "", `#${id}`);
  } catch {
    /* بعض البيئات تمنع تعديل السجل — لا يؤثر على التنقل */
  }
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
