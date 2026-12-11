import type { Lang } from "@/lib/for";

/** The page's own words in each language. Case studies stay in English. */
export const copy: Record<
  Lang,
  {
    locale: string;
    preparedFor: string;
    forRole: string;
    why: string;
    cv: string;
    email: string;
    work: string;
    workNote: string;
    contactTitle: string;
    contactBody: string;
    made: string;
    sample: string;
    copyEmail: string;
    copied: string;
    allWork: string;
  }
> = {
  en: {
    locale: "en-GB",
    preparedFor: "Prepared for",
    forRole: "For the role of",
    why: "Why you",
    cv: "Download my CV",
    email: "Email me",
    work: "The work closest to what you need",
    workNote: "",
    contactTitle: "Let’s talk.",
    contactBody: "Reach me here. I reply in English, Arabic or French.",
    made: "Prepared on",
    sample: "Sample page",
    copyEmail: "Copy email address",
    copied: "Copied",
    allWork: "All my work",
  },
  fr: {
    locale: "fr-FR",
    preparedFor: "Préparé pour",
    forRole: "Pour le poste de",
    why: "Pourquoi vous",
    cv: "Télécharger mon CV",
    email: "M’écrire",
    work: "Les projets les plus proches de vos besoins",
    workNote: "Les études de cas sont en anglais.",
    contactTitle: "Parlons-en.",
    contactBody: "Écrivez-moi ici. Je réponds en français, en anglais ou en arabe.",
    made: "Préparé le",
    sample: "Page d’exemple",
    copyEmail: "Copier l’adresse e-mail",
    copied: "Copiée",
    allWork: "Tous mes projets",
  },
  ar: {
    locale: "ar-LB",
    preparedFor: "مُعدّة خصيصاً لـ",
    forRole: "لوظيفة",
    why: "لماذا أنتم",
    cv: "حمّل سيرتي الذاتية",
    email: "راسلني",
    work: "الأعمال الأقرب إلى ما تحتاجونه",
    workNote: "دراسات الحالة باللغة الإنجليزية.",
    contactTitle: "لنتحدّث.",
    contactBody: "تواصلوا معي هنا. أردّ بالعربية أو الإنجليزية أو الفرنسية.",
    made: "أُعدّت في",
    sample: "صفحة نموذجية",
    copyEmail: "انسخ البريد الإلكتروني",
    copied: "تم النسخ",
    allWork: "كل أعمالي",
  },
};
