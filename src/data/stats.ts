/**
 * الإحصاءات — مصدر وحيد لجميع الأرقام الواردة في قسم «التحدي الوطني».
 * كل رقم مرتبط بمعرّف مصدر (sourceId) في ملف sources.ts، مع سنة مرجعية ونطاق.
 * لتحديث رقم: عدّله هنا فقط وسينعكس في كل المواقع.
 */

export interface Stat {
  id: string;
  /** القيمة العددية الفعلية (لا يتجاوزها العدّاد المتحرك أبداً) */
  value: number;
  decimals?: number;
  /** لاحقة تُعرض بعد الرقم مباشرة مثل + أو % */
  suffix?: string;
  /** وحدة القياس (تُعرض بجانب الرقم) */
  unit?: string;
  label: string;
  /** السنة المرجعية كما وردت في المواد المقدمة */
  year: string;
  sourceId: string;
  /** نطاق الرقم وحدود تفسيره */
  scope: string;
}

const list: Stat[] = [
  // ——— النفايات وإعادة التدوير ———
  {
    id: "waste-2024",
    value: 135.1,
    decimals: 1,
    unit: "مليون طن",
    label: "إجمالي النفايات المسجلة في المملكة",
    year: "2024",
    sourceId: "research-national-waste",
    scope: "التحدي الوطني الأوسع للنفايات — لا يمثل كمية الفائض القابل للتبرع.",
  },
  {
    id: "waste-2025",
    value: 134,
    unit: "مليون طن",
    label: "حجم النفايات المقدّر",
    year: "2025 (تقدير)",
    sourceId: "research-national-waste",
    scope: "تقدير للتحدي الوطني الأوسع — لا يمثل كمية الفائض القابل للتبرع.",
  },
  {
    id: "recycling-rate",
    value: 18,
    suffix: "%",
    label: "نسبة ما أُعيد تدويره من النفايات",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-national-waste",
    scope: "نسبة التدوير من إجمالي النفايات، وليست نسبة من الفائض العيني.",
  },
  {
    id: "recycling-target",
    value: 90,
    suffix: "%",
    label: "المستهدف الوطني لنسبة التدوير",
    year: "2040 (مستهدف)",
    sourceId: "research-national-waste",
    scope: "مستهدف وطني مستقبلي وليس نتيجة محققة.",
  },

  // ——— الخسائر الاقتصادية ———
  {
    id: "food-waste-cost",
    value: 40,
    suffix: "+",
    unit: "مليار ريال سنوياً",
    label: "كلفة الهدر الغذائي (تتجاوز)",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-economic-losses",
    scope: "كلفة سنوية تقديرية للهدر الغذائي.",
  },
  {
    id: "water-loss",
    value: 7,
    unit: "مليارات ريال",
    label: "الخسائر المائية المرتبطة بالهدر الغذائي (تقديرية)",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-economic-losses",
    scope: "قيمة تقديرية مرتبطة بالهدر الغذائي.",
  },
  {
    id: "ewaste-value",
    value: 7.5,
    decimals: 1,
    unit: "مليار ريال",
    label: "القيمة الاقتصادية المقدّرة للأجهزة الإلكترونية المتوقع التخلص منها",
    year: "2025 – 2030 (توقع)",
    sourceId: "research-economic-losses",
    scope: "تقدير مستقبلي للفترة بين 2025 و2030.",
  },
  {
    id: "ewaste-landfill",
    value: 85,
    suffix: "%",
    label: "نسبة النفايات الإلكترونية المنتهية في المدافن",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-economic-losses",
    scope: "وفق البيانات المقدمة للمشروع؛ تتطلب تحققاً من المصدر.",
  },

  // ——— الوعي وسهولة الوصول (مؤشرات دراسات محددة) ———
  {
    id: "unaware-sites",
    value: 71,
    suffix: "%",
    label: "من المستهلكين يجهلون مواقع مراكز التدوير والاستلام",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-consumer-study",
    scope: "مؤشر خاص بالدراسة المشار إليها — وليس إحصاءً وطنياً ممثلاً.",
  },
  {
    id: "dammam-devices",
    value: 45,
    suffix: "%",
    label: "من الأسر المشمولة تحتفظ بالأجهزة المهملة داخل المنازل",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-dammam-study",
    scope: "مؤشر خاص بالأسر المشمولة في دراسة الدمام — وليس إحصاءً وطنياً ممثلاً.",
  },
  {
    id: "barrier-data-security",
    value: 29,
    suffix: "%",
    label: "مخاوف أمن البيانات",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-consumer-study",
    scope: "عائق رئيسي ضمن الدراسة المشار إليها فقط.",
  },
  {
    id: "barrier-awareness",
    value: 22,
    suffix: "%",
    label: "ضعف الوعي",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-consumer-study",
    scope: "عائق رئيسي ضمن الدراسة المشار إليها فقط.",
  },
  {
    id: "barrier-collection-points",
    value: 21,
    suffix: "%",
    label: "محدودية نقاط الجمع",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-consumer-study",
    scope: "عائق رئيسي ضمن الدراسة المشار إليها فقط.",
  },

  // ——— تشتت القنوات ———
  {
    id: "npo-count",
    value: 7200,
    suffix: "+",
    label: "منظمة غير ربحية",
    year: "غير محددة في المواد المقدمة",
    sourceId: "research-npo-landscape",
    scope: "عدد المنظمات غير الربحية وفق المواد المقدمة.",
  },
  {
    id: "collection-licenses",
    value: 16000,
    suffix: "+",
    label: "ترخيص لجمع التبرعات",
    year: "2025",
    sourceId: "research-npo-landscape",
    scope: "عدد تراخيص جمع التبرعات وفق المواد المقدمة.",
  },
  {
    id: "orgs-with-inkind-data",
    value: 12,
    label: "جهة ومبادرة رئيسية رُصدت لديها بيانات صريحة عن التبرعات العينية المستلمة فعلياً",
    year: "نطاق الحصر البحثي المقدم",
    sourceId: "research-scope-inventory",
    scope: "الرقم يخص نطاق الحصر البحثي المقدم فقط، ولا يعني أن هذه هي الجهات الوحيدة وطنياً.",
  },
];

export const stats: Record<string, Stat> = Object.fromEntries(list.map((s) => [s.id, s]));
export const statsList = list;

/** يُنسّق الرقم للعرض بالأرقام اللاتينية كما وردت في المواد المقدمة */
export function formatNumber(value: number, decimals = 0): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
