/**
 * إعدادات المشروع — الملف الوحيد لتعديل بيانات التواصل وروابط النشر.
 * لا تضع هنا بيانات غير حقيقية. اترك الحقل فارغاً ('') ليُخفى من الموقع.
 */
export interface Settings {
  siteName: string;
  projectOwner: string;
  country: string;
  copyrightYear: number;
  siteUrl: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    social: { x: string; linkedin: string; instagram: string };
    mailSubject: string;
    mailBody: string;
  };
}

export const settings: Settings = {
  siteName: "فائض",
  projectOwner: "علي يوسف",
  country: "المملكة العربية السعودية",
  copyrightYear: new Date().getFullYear(),

  /**
   * عنوان الموقع الأساسي (لـ canonical و Open Graph).
   * مثال: "https://faed.example.sa/"  — اتركه فارغاً ليُستنتج تلقائياً من عنوان الصفحة الحالي.
   * لا يوجد نطاق إنتاجي مفترض.
   */
  siteUrl: "",

  contact: {
    /** البريد الرسمي للتواصل بشأن الشراكة. فارغ = لم يُحدَّد بعد. */
    email: "",
    /** رقم هاتف اختياري (يُعرض فقط إذا تم تعبئته). */
    phone: "",
    /** عنوان اختياري (يُعرض فقط إذا تم تعبئته). */
    address: "",
    /** حسابات التواصل الاجتماعي الاختيارية (تُعرض فقط إذا تم تعبئتها). */
    social: {
      x: "",
      linkedin: "",
      instagram: "",
    },
    /** عنوان الرسالة الجاهزة */
    mailSubject: "التواصل بشأن الشراكة في مشروع فائض",
    /** نص الرسالة الجاهزة */
    mailBody:
      "السلام عليكم ورحمة الله وبركاته،\n\n" +
      "نود التواصل بشأن فرص التبني أو الرعاية أو الشراكة الاستراتيجية في مشروع «فائض».\n\n" +
      "اسم الجهة:\n" +
      "نوع الاهتمام (تبنٍّ كامل / رعاية مشتركة / شراكة استراتيجية / أخرى):\n" +
      "الاسم ووسيلة التواصل المفضلة:\n\n" +
      "وتقبلوا فائق التحية والتقدير.",
  },
};
