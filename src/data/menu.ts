// Mock menu data. Edit here to update items, prices, translations, or add a new client/shop.
export type Lang = "fr" | "en" | "ar";

export interface Translated {
  fr: string;
  en: string;
  ar: string;
}

export type TagKey = "bestseller" | "vegan" | "iced" | "hot" | "new" | "signature";

export interface MenuItem {
  id: string;
  category: string;
  price: number; // in TND; change currency in formatPrice
  image?: string; // optional URL; falls back to gradient placeholder
  emoji: string;
  name: Translated;
  description: Translated;
  tags: TagKey[];
}

export interface Category {
  id: string;
  name: Translated;
}

export const shop = {
  name: "Maison Café",
  tagline: {
    fr: "Café de spécialité · Tunis",
    en: "Specialty Coffee · Tunis",
    ar: "قهوة مختصة · تونس",
  } satisfies Translated,
};

export const tagLabels: Record<TagKey, Translated> = {
  bestseller: { fr: "Best-seller", en: "Best Seller", ar: "الأكثر مبيعًا" },
  vegan: { fr: "Végan", en: "Vegan", ar: "نباتي" },
  iced: { fr: "Glacé", en: "Iced", ar: "مثلج" },
  hot: { fr: "Chaud", en: "Hot", ar: "ساخن" },
  new: { fr: "Nouveau", en: "New", ar: "جديد" },
  signature: { fr: "Signature", en: "Signature", ar: "مميز" },
};

export const categories: Category[] = [
  { id: "hot", name: { fr: "Cafés Chauds", en: "Hot Coffees", ar: "قهوة ساخنة" } },
  { id: "cold", name: { fr: "Boissons Froides", en: "Cold Drinks", ar: "مشروبات باردة" } },
  { id: "pastries", name: { fr: "Viennoiseries", en: "Pastries", ar: "معجنات" } },
];

export const menuItems: MenuItem[] = [
  {
    id: "espresso",
    category: "hot",
    price: 4.5,
    emoji: "☕",
    name: { fr: "Espresso", en: "Espresso", ar: "إسبريسو" },
    description: {
      fr: "Une extraction courte et intense de notre mélange maison aux notes de cacao.",
      en: "A short, intense shot of our house blend with notes of cocoa.",
      ar: "جرعة قصيرة ومركزة من خلطتنا الخاصة بنكهات الكاكاو.",
    },
    tags: ["signature", "hot"],
  },
  {
    id: "cappuccino",
    category: "hot",
    price: 6.5,
    emoji: "☕",
    name: { fr: "Cappuccino", en: "Cappuccino", ar: "كابتشينو" },
    description: {
      fr: "Espresso, lait vapeur soyeux et mousse onctueuse, équilibre parfait.",
      en: "Espresso, silky steamed milk and a velvety foam — perfectly balanced.",
      ar: "إسبريسو وحليب مبخر ناعم مع رغوة كريمية متوازنة.",
    },
    tags: ["bestseller", "hot"],
  },
  {
    id: "v60",
    category: "hot",
    price: 7.5,
    emoji: "🫖",
    name: { fr: "V60 Filtre", en: "V60 Pour Over", ar: "في60 بالتقطير" },
    description: {
      fr: "Grain de saison filtré à la main, profil clair et floral.",
      en: "Seasonal single-origin, hand-brewed for a clean, floral cup.",
      ar: "حبوب موسمية مفلترة يدويًا بنكهة زهرية نقية.",
    },
    tags: ["signature", "new"],
  },
  {
    id: "iced-latte",
    category: "cold",
    price: 7,
    emoji: "🧊",
    name: { fr: "Iced Latte", en: "Iced Latte", ar: "لاتيه مثلج" },
    description: {
      fr: "Double espresso, lait frais et glace pilée. Doux et rafraîchissant.",
      en: "Double espresso over fresh milk and crushed ice. Smooth and refreshing.",
      ar: "إسبريسو مزدوج مع حليب طازج وثلج مجروش، منعش ولذيذ.",
    },
    tags: ["iced", "bestseller"],
  },
  {
    id: "cold-brew",
    category: "cold",
    price: 7.5,
    emoji: "🥤",
    name: { fr: "Cold Brew", en: "Cold Brew", ar: "كولد برو" },
    description: {
      fr: "Infusé à froid pendant 16h, naturellement doux et peu acide.",
      en: "Cold-steeped for 16 hours, naturally sweet and low in acidity.",
      ar: "منقوع بالماء البارد لـ16 ساعة، حلو طبيعيًا وقليل الحموضة.",
    },
    tags: ["iced", "vegan"],
  },
  {
    id: "matcha",
    category: "cold",
    price: 8.5,
    emoji: "🍵",
    name: { fr: "Matcha Glacé", en: "Iced Matcha", ar: "ماتشا مثلج" },
    description: {
      fr: "Matcha cérémonial fouetté avec lait d'avoine glacé.",
      en: "Ceremonial matcha whisked with iced oat milk.",
      ar: "ماتشا احتفالي مخفوق مع حليب الشوفان المثلج.",
    },
    tags: ["iced", "vegan", "new"],
  },
  {
    id: "croissant",
    category: "pastries",
    price: 3.5,
    emoji: "🥐",
    name: { fr: "Croissant au Beurre", en: "Butter Croissant", ar: "كرواسون بالزبدة" },
    description: {
      fr: "Feuilletage doré, beurre AOP, cuit au four chaque matin.",
      en: "Golden flaky layers with AOP butter, baked fresh every morning.",
      ar: "طبقات ذهبية مقرمشة بزبدة فاخرة، يُخبز طازجًا كل صباح.",
    },
    tags: ["bestseller"],
  },
  {
    id: "pain-choco",
    category: "pastries",
    price: 4,
    emoji: "🥐",
    name: { fr: "Pain au Chocolat", en: "Chocolate Pastry", ar: "بان أو شوكولا" },
    description: {
      fr: "Pâte feuilletée et deux bâtons de chocolat noir 70%.",
      en: "Buttery puff pastry with two batons of 70% dark chocolate.",
      ar: "عجينة الميلفاي مع قطعتين من الشوكولاتة الداكنة 70%.",
    },
    tags: ["signature"],
  },
  {
    id: "banana-bread",
    category: "pastries",
    price: 5.5,
    emoji: "🍌",
    name: { fr: "Banana Bread Vegan", en: "Vegan Banana Bread", ar: "خبز الموز نباتي" },
    description: {
      fr: "Moelleux, sans œufs ni lait, aux noix de pécan grillées.",
      en: "Moist, egg- and dairy-free, with toasted pecans.",
      ar: "طري، خالٍ من البيض والحليب، مع جوز البقان المحمص.",
    },
    tags: ["vegan", "new"],
  },
];

export const formatPrice = (price: number, lang: Lang) => {
  const currency = lang === "ar" ? "د.ت" : "TND";
  return lang === "ar" ? `${price} ${currency}` : `${price} ${currency}`;
};
