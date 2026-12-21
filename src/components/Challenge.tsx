import { useRef, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  BadgeAlert,
  ChevronDown,
  Cpu,
  Droplets,
  FileSearch,
  Home,
  Network,
  Recycle,
  Search,
  TrendingDown,
} from "lucide-react";
import { challenge } from "@/data/content";
import { sources, verificationLabels } from "@/data/sources";
import { stats, statsList, formatNumber, type Stat } from "@/data/stats";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/utils/cn";
import { Counter, PercentRing, Reveal, SectionHeading } from "./ui";

const c = challenge.cards;

/* رقم مرتبط بالبيانات المركزية */
function N({ id, className }: { id: string; className?: string }) {
  const s = stats[id];
  return <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} className={className} />;
}

function StatusBadge({ status }: { status: "verified" | "requires-verification" }) {
  const ok = status === "verified";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold",
        ok ? "bg-primary-soft text-primary" : "bg-gold-soft text-gold-dark",
      )}
    >
      <BadgeAlert className="h-3.5 w-3.5" aria-hidden="true" />
      {verificationLabels[status]}
    </span>
  );
}

function Caveat({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold-soft px-4 py-3 text-sm font-semibold leading-7 text-gold-dark">
      <AlertTriangle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-5 space-y-2 border-t border-navy/10 pt-4 text-[0.95rem] leading-7 text-ink">
      {lines.map((l) => (
        <li key={l} className="flex gap-2.5">
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
          <span>{l}</span>
        </li>
      ))}
    </ul>
  );
}

function CardShell({
  icon,
  tag,
  title,
  refIds,
  onOpenRegister,
  className,
  children,
  delay,
}: {
  icon: ReactNode;
  tag: string;
  title: string;
  refIds: string[];
  onOpenRegister: () => void;
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  const used = refIds.map((id) => stats[id]);
  const years = Array.from(new Set(used.map((s) => s.year)));
  const status = used.every((s) => sources[s.sourceId].status === "verified") ? "verified" : "requires-verification";
  return (
    <Reveal delay={delay} className={cn("flex flex-col rounded-3xl border border-navy/10 bg-white p-5 shadow-[0_2px_24px_-12px_rgba(20,43,56,0.25)] sm:p-7", className)}>
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">{icon}</span>
        <div>
          <p className="text-xs font-bold tracking-wide text-primary">{tag}</p>
          <h3 className="text-lg font-extrabold leading-snug text-navy sm:text-xl">{title}</h3>
        </div>
      </div>
      <div className="flex-1">{children}</div>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-dashed border-navy/15 pt-4 text-xs text-ink">
        <span className="font-semibold">المرجع: مواد بحثية مقدمة للمشروع</span>
        <span aria-hidden="true">•</span>
        <span>السنة: {years.join(" / ")}</span>
        <StatusBadge status={status} />
        <button
          type="button"
          onClick={onOpenRegister}
          className="ms-auto inline-flex items-center gap-1 font-bold text-primary underline-offset-4 hover:underline"
        >
          <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
          تفاصيل المصدر
        </button>
      </div>
    </Reveal>
  );
}

function Metric({ id, tone = "plain", note }: { id: string; tone?: "plain" | "accent"; note?: string }) {
  const s = stats[id];
  return (
    <div className={cn("rounded-2xl p-4", tone === "accent" ? "bg-primary text-white" : "bg-mist")}>
      <p className="flex flex-wrap items-baseline gap-x-1.5 leading-none">
        <N id={id} className="text-3xl font-black sm:text-4xl" />
        {s.unit && <span className={cn("text-sm font-bold", tone === "accent" ? "text-lime" : "text-primary")}>{s.unit}</span>}
      </p>
      <p className={cn("mt-2 text-sm font-semibold leading-6", tone === "accent" ? "text-white/90" : "text-ink")}>
        {note ?? s.label}
      </p>
      <p className={cn("mt-1 text-xs font-bold", tone === "accent" ? "text-lime" : "text-gold-dark")}>{s.year}</p>
    </div>
  );
}

function BarRow({ id, label, color = "bg-primary" }: { id: string; label: string; color?: string }) {
  const s = stats[id];
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold text-navy">{label}</span>
        <N id={id} className="font-extrabold text-navy" />
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-mist" role="img" aria-label={`${label}: ${s.value}%`}>
        <div className={cn("bar-fill h-full rounded-full", color)} style={{ width: `${s.value}%` }} />
      </div>
    </div>
  );
}

export default function Challenge() {
  const [open, setOpen] = useState(false);
  const registerRef = useRef<HTMLDivElement>(null);

  const openRegister = () => {
    setOpen(true);
    requestAnimationFrame(() => scrollToSection("sources-register"));
  };

  const recycled = stats["recycling-rate"].value;
  const target = stats["recycling-target"].value;

  return (
    <section id="challenge" aria-labelledby="challenge-title" className="relative bg-warm py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading eyebrow={challenge.eyebrow} title={challenge.title} subtitle={challenge.subtitle} id="challenge-title" />
          <Reveal delay={100}>
            <p className="text-base leading-8 text-ink">{challenge.intro}</p>
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-medium leading-7 text-white">
              <BadgeAlert className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {challenge.verificationNotice}
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* 1) النفايات وإعادة التدوير */}
          <CardShell
            className="lg:col-span-2"
            icon={<Recycle className="h-6 w-6" aria-hidden="true" />}
            tag={c.waste.tag}
            title={c.waste.title}
            refIds={["waste-2024", "waste-2025", "recycling-rate", "recycling-target"]}
            onOpenRegister={openRegister}
          >
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Metric id="waste-2024" tone="accent" note="إجمالي النفايات المسجلة في المملكة" />
                  <Metric id="waste-2025" note="حجم النفايات المقدّر" />
                  <Metric id="recycling-rate" note="نسبة ما أُعيد تدويره منها" />
                </div>
                <Lines lines={c.waste.lines.concat(c.waste.target)} />
              </div>

              <div className="flex flex-col justify-center rounded-2xl bg-mist p-5">
                <p className="mb-5 text-sm font-bold text-navy">نسبة التدوير الحالية مقابل المستهدف الوطني</p>
                <div className="relative pb-14 pt-9">
                  <div className="h-5 overflow-hidden rounded-full bg-white ring-1 ring-navy/10">
                    <div className="bar-fill h-full rounded-full bg-primary" style={{ width: `${recycled}%` }} />
                  </div>
                  {/* قيمة الحالي */}
                  <div className="absolute top-0 translate-x-1/2 text-center" style={{ insetInlineStart: `${recycled}%` }}>
                    <p className="whitespace-nowrap text-xs font-extrabold text-primary">{recycled}% تدوير</p>
                    <span className="mx-auto block h-3 w-px bg-primary" aria-hidden="true" />
                  </div>
                  {/* قيمة المستهدف */}
                  <span
                    className="absolute bottom-5 top-9 w-0.5 bg-gold"
                    style={{ insetInlineStart: `${target}%` }}
                    aria-hidden="true"
                  />
                  <p
                    className="absolute bottom-0 whitespace-nowrap text-xs font-extrabold text-gold-dark"
                    style={{ insetInlineEnd: `${100 - target}%` }}
                  >
                    مستهدف {target}% بحلول 2040
                  </p>
                </div>
                <p className="text-xs leading-6 text-ink">
                  الشريط يعرض النسبتين المذكورتين فقط (18% و90%) على مقياس من 0 إلى 100%، دون أي مسار زمني أو توقعات إضافية.
                </p>
              </div>
            </div>
            <Caveat>{c.waste.caveat}</Caveat>
          </CardShell>

          {/* 2) الخسائر الاقتصادية */}
          <CardShell
            icon={<TrendingDown className="h-6 w-6" aria-hidden="true" />}
            tag={c.economic.tag}
            title={c.economic.title}
            refIds={["food-waste-cost", "water-loss", "ewaste-value", "ewaste-landfill"]}
            onOpenRegister={openRegister}
            delay={60}
          >
            <div className="rounded-2xl bg-navy p-5 text-white">
              <p className="text-sm font-semibold text-white/80">كلفة الهدر الغذائي سنوياً (تتجاوز)</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-2 leading-none">
                <N id="food-waste-cost" className="text-5xl font-black text-lime" />
                <span className="text-lg font-bold">مليار ريال</span>
              </p>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl bg-mist p-4">
                <Droplets className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="leading-none">
                    <N id="water-loss" className="text-2xl font-black" />
                    <span className="ms-1 text-xs font-bold text-primary">مليارات ريال</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-5 text-ink">خسائر مائية مرتبطة بالهدر الغذائي (تقديرية)</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-mist p-4">
                <Cpu className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="leading-none">
                    <N id="ewaste-value" className="text-2xl font-black" />
                    <span className="ms-1 text-xs font-bold text-primary">مليار ريال</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-5 text-ink">قيمة أجهزة إلكترونية متوقع التخلص منها (2025–2030)</p>
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-2xl bg-mist p-4">
              <BarRow id="ewaste-landfill" label="نفايات إلكترونية تنتهي في المدافن (وفق البيانات المقدمة)" color="bg-gold" />
            </div>
            <Lines lines={c.economic.lines} />
          </CardShell>

          {/* 3) الوعي وسهولة الوصول */}
          <CardShell
            icon={<Search className="h-6 w-6" aria-hidden="true" />}
            tag={c.awareness.tag}
            title={c.awareness.title}
            refIds={["unaware-sites", "dammam-devices", "barrier-data-security", "barrier-awareness", "barrier-collection-points"]}
            onOpenRegister={openRegister}
            delay={120}
          >
            <div className="grid gap-3">
              <div className="flex items-center gap-4 rounded-2xl bg-mist p-4">
                <PercentRing percent={stats["unaware-sites"].value} size={88} stroke={9}>
                  <N id="unaware-sites" className="text-lg font-black text-navy" />
                </PercentRing>
                <p className="text-sm font-semibold leading-6 text-ink">من المستهلكين في الدراسة المشار إليها يجهلون مواقع مراكز التدوير والاستلام</p>
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-mist p-4">
                <PercentRing percent={stats["dammam-devices"].value} size={88} stroke={9} color="#C6A667">
                  <N id="dammam-devices" className="text-lg font-black text-navy" />
                </PercentRing>
                <p className="text-sm font-semibold leading-6 text-ink">
                  من الأسر المشمولة في دراسة الدمام تحتفظ بالأجهزة المهملة داخل المنازل
                  <Home className="ms-1 inline h-4 w-4 text-gold-dark" aria-hidden="true" />
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-navy/10 p-4">
              <p className="mb-3 text-sm font-extrabold text-navy">{c.awareness.barriersTitle}</p>
              <div className="space-y-3.5">
                <BarRow id="barrier-data-security" label={stats["barrier-data-security"].label} />
                <BarRow id="barrier-awareness" label={stats["barrier-awareness"].label} />
                <BarRow id="barrier-collection-points" label={stats["barrier-collection-points"].label} />
              </div>
            </div>
            <Lines lines={c.awareness.lines} />
            <Caveat>{c.awareness.caveat}</Caveat>
          </CardShell>

          {/* 4) تشتت القنوات */}
          <CardShell
            className="lg:col-span-2"
            icon={<Network className="h-6 w-6" aria-hidden="true" />}
            tag={c.fragmented.tag}
            title={c.fragmented.title}
            refIds={["npo-count", "collection-licenses", "orgs-with-inkind-data"]}
            onOpenRegister={openRegister}
            delay={60}
          >
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Metric id="npo-count" tone="accent" />
                  <Metric id="collection-licenses" note="ترخيص لجمع التبرعات" />
                  <Metric id="orgs-with-inkind-data" note="جهة ومبادرة رئيسية رُصدت لديها بيانات عينية صريحة (ضمن نطاق الحصر البحثي المقدم)" />
                </div>
                <Lines lines={c.fragmented.lines} />
              </div>
              <div className="flex flex-col justify-center">
                <div className="rounded-2xl bg-mist p-5">
                  <p className="text-sm font-extrabold text-navy">كيف نقرأ رقم الـ {formatNumber(stats["orgs-with-inkind-data"].value)}؟</p>
                  <p className="mt-2 text-sm leading-7 text-ink">{c.fragmented.caveat}</p>
                </div>
              </div>
            </div>
          </CardShell>
        </div>

        {/* سجل المصادر */}
        <Reveal className="mt-8" >
          <div id="sources-register" ref={registerRef} className="rounded-3xl border border-navy/10 bg-white">
            <h3>
              <button
                type="button"
                id="sources-trigger"
                aria-expanded={open}
                aria-controls="sources-panel"
                onClick={() => setOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-4 rounded-3xl px-5 py-4 text-start sm:px-7"
              >
                <span className="flex items-center gap-3 text-lg font-extrabold text-navy">
                  <FileSearch className="h-6 w-6 text-primary" aria-hidden="true" />
                  {challenge.registerTitle}
                  <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-gold-dark">{statsList.length} مؤشراً</span>
                </span>
                <ChevronDown className={cn("h-5 w-5 shrink-0 text-ink transition-transform", open && "rotate-180")} aria-hidden="true" />
              </button>
            </h3>
            <div
              id="sources-panel"
              role="region"
              aria-labelledby="sources-trigger"
              className={cn("grid transition-[grid-template-rows] duration-300", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden" {...(!open ? { inert: true } : {})}>
                <div className="border-t border-navy/10 px-5 pb-6 pt-4 sm:px-7">
                  <p className="text-sm leading-7 text-ink">{challenge.registerIntro}</p>
                  <ul className="mt-4 grid gap-3 md:grid-cols-2">
                    {statsList.map((s) => (
                      <RegisterItem key={s.id} stat={s} />
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-ink/80">{challenge.fileHint}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RegisterItem({ stat }: { stat: Stat }) {
  const src = sources[stat.sourceId];
  return (
    <li className="rounded-2xl border border-navy/10 bg-warm p-4 text-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="font-extrabold leading-6 text-navy">{stat.label}</p>
        <span dir="ltr" className="shrink-0 rounded-lg bg-white px-2 py-0.5 text-sm font-black text-primary ring-1 ring-navy/10">
          {formatNumber(stat.value, stat.decimals)}
          {stat.suffix}
        </span>
      </div>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs leading-6">
        <dt className="font-bold text-ink">المصدر</dt>
        <dd className="text-navy">{src.name}</dd>
        <dt className="font-bold text-ink">السنة المرجعية</dt>
        <dd className="text-navy">{stat.year}</dd>
        <dt className="font-bold text-ink">الرابط</dt>
        <dd className="text-navy">
          {src.url ? (
            <a href={src.url} target="_blank" rel="noopener noreferrer" className="break-all text-primary underline">
              {src.url}
            </a>
          ) : (
            challenge.urlUnavailable
          )}
        </dd>
        <dt className="font-bold text-ink">النطاق</dt>
        <dd className="text-navy">{stat.scope}</dd>
        <dt className="font-bold text-ink">حالة التحقق</dt>
        <dd>
          <StatusBadge status={src.status} />
        </dd>
      </dl>
    </li>
  );
}
