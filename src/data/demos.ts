export interface DemoProject {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  theme: "dark" | "light" | "medical";
}

export const COFFEE_SOFT_DEMOS: DemoProject[] = [
  {
    id: "aram-cafe",
    title: "کافێی ئارام",
    category: "مینیوی دیجیتاڵی QR",
    description: "مینیوی کارای کافێ بە تێمای تاریک و گەڕان و داواکردن.",
    url: "https://aramcafe.ai.studio",
    theme: "dark",
  },
  {
    id: "sadaf-store",
    title: "سەدەف ستۆر",
    category: "فرۆشگای ئۆنلاین",
    description: "فرۆشگای بۆن، کاتژمێر و دیاری بە سەبەتە و بەستنەوە بە واتسئەپ.",
    url: "https://sadafstore.ai.studio",
    theme: "light",
  },
  {
    id: "aso-dental",
    title: "نۆرینگەی ددانی ئاسۆ",
    category: "سیستەمی نۆرەگرتن",
    description: "هەڵبژاردنی پزیشک، کات و دەرکردنی پسوڵەی نۆرە بە شێوەی ئەلیکترۆنی.",
    url: "https://noringayaso.ai.studio",
    theme: "medical",
  },
];
