export type LocalizedText = {
  ar: string;
  he: string;
};

export type Product = {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number; // in USD
  image: string;
  sizes?: string[];
};

export const products: Product[] = [
  {
    id: 'shirt-1',
    name: { ar: 'تيشيرت يومي', he: 'חולצת טי יום-יומית' },
    description: { ar: 'تيشيرت قطن عضوي ناعم بقصة أنيقة. متوفر بعدة ألوان.', he: 'חולצת כותנה אורגנית רכה עם גזרה אלגנטית. זמינה בכמה צבעים.' },
    price: 28,
    image: '/products/prod-4.svg',
    sizes: ['S','M','L','XL'],
  },
  {
    id: 'hoodie-1',
    name: { ar: 'هودي بسحاب مريح', he: 'קפוצ’ון עם רוכסן נוח' },
    description: { ar: 'داخل مبطّن ناعم، غطاء رأس مُصمم، وسحاب متين.', he: 'פנימייה רכה, כובע מובנה, ורוכסן עמיד.' },
    price: 69,
    image: '/products/prod-2.svg',
    sizes: ['S','M','L','XL'],
  },
  {
    id: 'dress-1',
    name: { ar: 'فستان ميدي', he: 'שמלת מידי' },
    description: { ar: 'فستان خفيف بقصة جذابة مناسب من النهار إلى المساء.', he: 'שמלה קלה עם גזרה מחמיאה, מתאימה מיום לערב.' },
    price: 89,
    image: '/products/prod-3.svg',
    sizes: ['S','M','L','XL'],
  },
  {
    id: 'jacket-1',
    name: { ar: 'جاكيت جينز كلاسيكي', he: 'ז’קט ג’ינס קלאסי' },
    description: { ar: 'جاكيت جينز خالد بقصة نحيفة وعصرية.', he: 'ז’קט ג’ינס קלאסי עם גזרה צרה ומודרנית.' },
    price: 110,
    image: '/products/prod-5.svg',
    sizes: ['S','M','L','XL'],
  },
  {
    id: 'jeans-1',
    name: { ar: 'جينز بقصة مستقيمة', he: 'ג’ינס בגזרת ישיבה ישרה' },
    description: { ar: 'جينز بخصر متوسط من ألياف مستدامة مع مرونة طفيفة.', he: 'ג’ינס בגובה מותן בינוני, עשוי בד בר-קיימא עם אלסטיות קלה.' },
    price: 79,
    image: '/products/prod-1.svg',
    sizes: ['S','M','L','XL'],
  },
  {
    id: 'sneaker-1',
    name: { ar: 'حذاء سنيكرز بسيط', he: 'נעלי סניקרס מינימליסטיות' },
    description: { ar: 'حذاء منخفض نظيف مع نعل مبطّن لراحة طوال اليوم.', he: 'נעלי טופ-לואו נקיות עם סולייה מרופדת לנוחות כל היום.' },
    price: 95,
    image: '/products/prod-6.svg',
    sizes: ['S','M','L','XL'],
  },
  {
    id: 'hat-1',
    name: { ar: 'قبعة بيسبول كلاسيكية', he: 'כובע בייסבול קלאסי' },
    description: { ar: 'قبعة قابلة للتعديل بشعار مطرز — مثالية للارتداء اليومي.', he: 'כובע מתכוונן עם לוגו רקום — מושלם ללבוש יומיומי.' },
    price: 22,
    image: '/products/prod-1.svg',
    sizes: ['S','M','L'],
  },
  {
    id: 'socks-1',
    name: { ar: 'جوارب مريحة (3 قطع)', he: 'גרביים נוחות (3 יח’)' },
    description: { ar: 'جوارب من مزيج قطن ناعم مع كعب وأصبع معزّزين.', he: 'גרביים מתערובת כותנה רכה עם עקב והגנה מחוזקים.' },
    price: 12,
    image: '/products/prod-3.svg',
    sizes: ['S','M','L'],
  },
  {
    id: 'belt-1',
    name: { ar: 'حزام جلد', he: 'חגורת עור' },
    description: { ar: 'حزام من جلد كامل الحبوب مع إبزيم غير لامع؛ متعدد الاستخدامات ومتين.', he: 'חגורת עור מלא עם אבזם מט; ורסטילית ועמידה.' },
    price: 35,
    image: '/products/prod-5.svg',
    sizes: ['M','L','XL'],
  },
];
