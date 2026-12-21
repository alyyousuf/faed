/**
 * سجل المصادر المرجعية.
 *
 * قاعدة صارمة: لا تُضاف هنا مصادر أو روابط غير مؤكدة.
 * المواد البحثية المقدمة للمشروع لم تتضمن أسماء جهات نشر أو روابط محددة،
 * لذلك تُصنَّف جميع المصادر الحالية بحالة "requires-verification"
 * ولا تُعرض كحقائق معتمدة رسمياً.
 *
 * لتوثيق مصدر: عدّل name و url و status إلى "verified" بعد التحقق الفعلي.
 */

export type VerificationStatus = "verified" | "requires-verification";

export interface Source {
  id: string;
  /** اسم المصدر كما ورد في المواد المقدمة */
  name: string;
  /** رابط المصدر — null إذا لم يُقدَّم رابط موثوق */
  url: string | null;
  status: VerificationStatus;
  /** ملاحظة داخلية للمراجعة */
  note: string;
}

export const verificationLabels: Record<VerificationStatus, string> = {
  verified: "تم التحقق",
  "requires-verification": "يتطلب التحقق",
};

export const sources: Record<string, Source> = {
  "research-national-waste": {
    id: "research-national-waste",
    name: "بيانات النفايات الوطنية الواردة في المواد البحثية المقدمة للمشروع",
    url: null,
    status: "requires-verification",
    note: "لم تُحدَّد الجهة الناشرة أو الرابط في المواد المقدمة. يلزم تحديد المصدر الرسمي قبل أي اعتماد.",
  },
  "research-economic-losses": {
    id: "research-economic-losses",
    name: "بيانات الهدر والخسائر الاقتصادية الواردة في المواد البحثية المقدمة للمشروع",
    url: null,
    status: "requires-verification",
    note: "لم تُحدَّد الجهة الناشرة أو الرابط في المواد المقدمة. يلزم تحديد المصدر الرسمي قبل أي اعتماد.",
  },
  "research-consumer-study": {
    id: "research-consumer-study",
    name: "الدراسة الاستهلاكية المشار إليها في المواد المقدمة (غير محددة البيانات)",
    url: null,
    status: "requires-verification",
    note: "دراسة محددة النطاق؛ لم يُقدَّم عنوانها أو جهتها أو عينتها. لا تُعمَّم نتائجها وطنياً.",
  },
  "research-dammam-study": {
    id: "research-dammam-study",
    name: "دراسة الدمام المشار إليها في المواد المقدمة (غير محددة البيانات)",
    url: null,
    status: "requires-verification",
    note: "دراسة محددة النطاق جغرافياً؛ لم يُقدَّم عنوانها أو جهتها أو عينتها. لا تُعمَّم نتائجها وطنياً.",
  },
  "research-npo-landscape": {
    id: "research-npo-landscape",
    name: "بيانات القطاع غير الربحي والتراخيص الواردة في المواد البحثية المقدمة للمشروع",
    url: null,
    status: "requires-verification",
    note: "لم تُحدَّد الجهة الناشرة أو الرابط في المواد المقدمة. يلزم تحديد المصدر الرسمي قبل أي اعتماد.",
  },
  "research-scope-inventory": {
    id: "research-scope-inventory",
    name: "نطاق الحصر البحثي المقدم للمشروع",
    url: null,
    status: "requires-verification",
    note: "الرقم يخص نطاق الحصر البحثي المقدم فقط، ولا يعني أن هذه هي الجهات الوحيدة وطنياً.",
  },
};
