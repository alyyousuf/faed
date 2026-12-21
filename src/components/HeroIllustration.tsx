import { Armchair, BadgeCheck, Building2, Laptop, Package, ShieldCheck, Shirt, UserRound, Utensils, WashingMachine } from "lucide-react";

/**
 * رسم مفاهيمي: المتبرعون (يمين) ⇄ جسر فائض الرقمي (المركز) ⇄ الجمعيات المرخصة (يسار)،
 * وأصناف الفائض تتصل بالجسر. فائض هنا «عقدة ربط» وليست مستودعاً أو ناقلاً أو جهة استلام.
 */
export default function HeroIllustration() {
  const chips = [
    { x: 150, y: 62, Icon: Shirt, label: "ملابس وأحذية" },
    { x: 280, y: 40, Icon: Armchair, label: "أثاث ومفروشات" },
    { x: 410, y: 62, Icon: WashingMachine, label: "أجهزة كهربائية" },
    { x: 150, y: 458, Icon: Laptop, label: "أجهزة إلكترونية" },
    { x: 280, y: 480, Icon: Utensils, label: "فائض غذائي" },
    { x: 410, y: 458, Icon: Package, label: "ورق وكتب ومواد أخرى" },
  ];

  return (
    <svg
      viewBox="0 0 560 520"
      role="img"
      aria-labelledby="hero-art-title hero-art-desc"
      className="h-auto w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="hero-art-title">رسم مفاهيمي لجسر فائض الرقمي</title>
      <desc id="hero-art-desc">
        يربط جسر رقمي موثوق بين المتبرعين من الأفراد والمنشآت وبين الجمعيات المرخصة، ويتصل به عدد من أصناف الفائض العيني.
        فائض عقدة ربط رقمية وليست مستودعاً أو جهة استلام.
      </desc>
      <defs>
        <radialGradient id="hubGrad" cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor="#1f8a69" />
          <stop offset="1" stopColor="#0f4d39" />
        </radialGradient>
        <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.03" />
        </linearGradient>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* لوحة الخلفية */}
      <rect x="8" y="8" width="544" height="504" rx="36" fill="url(#panelGrad)" stroke="#fff" strokeOpacity="0.14" />
      <g stroke="#fff" strokeOpacity="0.06" fill="none">
        <circle cx="280" cy="260" r="120" />
        <circle cx="280" cy="260" r="190" />
        <circle cx="280" cy="260" r="260" />
      </g>

      {/* خطوط أصناف الفائض نحو الجسر */}
      <g fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="4 6">
        <path d="M150 84 C170 150 220 190 250 208" />
        <path d="M280 62 L280 196" />
        <path d="M410 84 C390 150 340 190 310 208" />
        <path d="M150 436 C170 370 220 330 250 312" />
        <path d="M280 458 L280 324" />
        <path d="M410 436 C390 370 340 330 310 312" />
      </g>

      {/* خطوط المتبرعين → الجسر → الجمعيات (حركة خفيفة) */}
      <g fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 8" className="animate-dash" stroke="#95C11F">
        <path d="M432 168 C390 168 360 210 338 240" />
        <path d="M432 352 C390 352 360 310 338 280" />
        <path d="M222 240 C200 210 170 168 128 168" />
        <path d="M222 280 C200 310 170 352 128 352" />
      </g>

      {/* المتبرعون — اليمين */}
      <g filter="url(#softShadow)">
        <circle cx="470" cy="168" r="38" fill="#F8FAF7" />
        <circle cx="470" cy="352" r="38" fill="#F8FAF7" />
      </g>
      <UserRound x={452} y={150} width={36} height={36} stroke="#176B50" strokeWidth={1.8} />
      <Building2 x={452} y={334} width={36} height={36} stroke="#176B50" strokeWidth={1.8} />
      <text x="470" y="228" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="700">
        الأفراد والأسر
      </text>
      <text x="470" y="412" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="700">
        الشركات والمنشآت
      </text>

      {/* الجمعيات المرخصة — اليسار */}
      <g filter="url(#softShadow)">
        <circle cx="90" cy="168" r="38" fill="#95C11F" />
        <circle cx="90" cy="352" r="38" fill="#95C11F" />
      </g>
      <BadgeCheck x={72} y={150} width={36} height={36} stroke="#142B38" strokeWidth={1.8} />
      <BadgeCheck x={72} y={334} width={36} height={36} stroke="#142B38" strokeWidth={1.8} />
      <text x="90" y="228" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="700">
        جمعية مرخصة
      </text>
      <text x="90" y="412" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="700">
        جمعية مرخصة
      </text>

      {/* الجسر الرقمي — المركز */}
      <circle cx="280" cy="260" r="64" fill="none" stroke="#95C11F" strokeWidth="2" className="animate-pulse-ring" style={{ transformOrigin: "280px 260px" }} />
      <g filter="url(#softShadow)">
        <circle cx="280" cy="260" r="66" fill="url(#hubGrad)" stroke="#C6A667" strokeWidth="3" />
      </g>
      <path d="M244 276c0-22 16-36 36-36s36 14 36 36" fill="none" stroke="#F8FAF7" strokeWidth="6" strokeLinecap="round" />
      <path d="M280 286c-12-3-18-13-15-25 12 0 21 8 21 18" fill="#95C11F" />
      <circle cx="244" cy="278" r="5" fill="#C6A667" />
      <circle cx="316" cy="278" r="5" fill="#C6A667" />
      <text x="280" y="318" textAnchor="middle" fill="#fff" fontSize="21" fontWeight="800">
        فائض
      </text>

      {/* بطاقة تحقق الترخيص */}
      <g transform="translate(280 206)">
        <rect x="-76" y="-16" width="152" height="32" rx="16" fill="#F8FAF7" />
        <ShieldCheck x={42} y={-9} width={18} height={18} stroke="#176B50" strokeWidth={2} />
        <text x="-10" y="5" textAnchor="middle" fill="#142B38" fontSize="14" fontWeight="700">
          تحقق من الترخيص
        </text>
      </g>

      {/* أصناف الفائض */}
      {chips.map(({ x, y, Icon, label }) => (
        <g key={label}>
          <title>{label}</title>
          <circle cx={x} cy={y} r="26" fill="#142B38" stroke="#fff" strokeOpacity="0.3" />
          <Icon x={x - 13} y={y - 13} width={26} height={26} stroke="#E7F2C2" strokeWidth={1.8} />
        </g>
      ))}
      <text x="280" y="108" textAnchor="middle" fill="#fff" fillOpacity="0.75" fontSize="15" fontWeight="600">
        أصناف الفائض العيني
      </text>
    </svg>
  );
}
