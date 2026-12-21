import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { formatNumber } from "@/data/stats";

/* ——— ظهور عند التمرير ——— */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  return (
    <Tag data-reveal="" className={className} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/* ——— عدّاد متحرك: ينتهي دائماً عند القيمة الفعلية ولا يتجاوزها ——— */
export function Counter({
  value,
  decimals = 0,
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    setShown(value);
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(t >= 1 ? value : Math.min(value, value * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        setShown(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)} dir="ltr">
      {formatNumber(shown, decimals)}
      {suffix}
    </span>
  );
}

/* ——— عنوان قسم ——— */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "start",
  id,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
  id?: string;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)} data-reveal="">
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-sm font-bold tracking-wide",
            dark ? "text-lime" : "text-primary",
          )}
        >
          <span className={cn("h-0.5 w-6 rounded-full", dark ? "bg-lime" : "bg-primary")} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={cn("text-3xl font-extrabold sm:text-4xl", dark ? "text-white" : "text-navy")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-3 text-lg font-semibold sm:text-xl", dark ? "text-gold" : "text-primary")}>{subtitle}</p>
      )}
    </div>
  );
}

/* ——— شعار فائض (علامة SVG مخصصة) ——— */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="16" fill="#176B50" />
      <path d="M10 40c0-12 10-20 22-20s22 8 22 20" fill="none" stroke="#F8FAF7" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M32 46c-8-2-12-9-10-17 8 0 14 5 14 12" fill="#95C11F" />
      <circle cx="10" cy="42" r="3.5" fill="#C6A667" />
      <circle cx="54" cy="42" r="3.5" fill="#C6A667" />
    </svg>
  );
}

/* ——— حلقة نسبة مئوية ——— */
export function PercentRing({
  percent,
  size = 96,
  stroke = 9,
  color = "#176B50",
  track = "#EDF2EF",
  children,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
          className="ring-fill"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}
