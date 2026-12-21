/**
 * الأرقام المالية التخطيطية للسنة الأولى.
 * جميع النسب والمجاميع تُحسب برمجياً من هذه القيم لضمان الاتساق.
 * هذه تقديرات تخطيطية أولية وليست عروض أسعار ملزمة أو ميزانية معتمدة.
 */

export interface BudgetItem {
  id: "tech" | "ops" | "marketing";
  label: string;
  amount: number;
  /** وصف مختصر للبند */
  hint: string;
}

export const budgetItems: BudgetItem[] = [
  { id: "tech", label: "التطوير التقني", amount: 155_000, hint: "بناء المنصة الرقمية المقترحة" },
  { id: "ops", label: "التشغيل والصيانة", amount: 90_000, hint: "تشغيل المنصة وصيانتها خلال السنة الأولى" },
  { id: "marketing", label: "حملة الدعاية والتسويق للإطلاق", amount: 500_000, hint: "حملة التوعية والإطلاق" },
];

export const totalBudget = budgetItems.reduce((sum, i) => sum + i.amount, 0); // 745,000

export const budgetShares = budgetItems.map((item) => ({
  ...item,
  percent: (item.amount / totalBudget) * 100, // 20.8 / 12.1 / 67.1
}));

const byId = (id: BudgetItem["id"]) => budgetItems.find((i) => i.id === id)!.amount;

export const partnershipOptions = {
  fullAdoption: { title: "التبني الكامل", amount: totalBudget },
  coSponsorship: {
    title: "الرعاية المشتركة",
    technicalOperational: { role: "شريك تقني وتشغيلي", amount: byId("tech") + byId("ops") }, // 245,000
    media: { role: "راعٍ إعلامي لحملة الإطلاق", amount: byId("marketing") }, // 500,000
  },
};

export const currency = "ريال";
export const currencyFull = "ريال سعودي";
