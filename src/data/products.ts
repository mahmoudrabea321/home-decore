export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  description: string;
  shortDescription: string;
  category: string;
  image: string;
  images: string[];
  features: string[];
  stock: number;
  rating: number;
  reviews: number;
  isBestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "فازة \"لوميير\" الخزفية المقوسة",
    slug: "lumiere-ceramic-arch-vase",
    price: 1200,
    originalPrice: 1500,
    description: "فازة مقوسة من الخزف المصبوب يدوياً على أيدي حرفيين محليين في مصر. اللمسة النهائية الرملية غير اللامعة تضفي عنصراً أرضياً يبعث على الهدوء في أي مساحة معيشة أو كونسول في المدخل.",
    shortDescription: "فازة مقوسة بتشطيب رملي غير لامع.",
    category: "إكسسوارات ديكور",
    image: "https://images.unsplash.com/photo-1612152505356-8ed5dda21234?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1612152505356-8ed5dda21234?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595954605556-9fcfb2b73059?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "صناعة يدوية في القاهرة",
      "تشطيب غير لامع لملمس طبيعي وعضوي",
      "مثالية لعشب البامباس المجفف أو الفروع الهيكلية",
      "الأبعاد: الطول 25 سم × العرض 15 سم"
    ],
    stock: 12,
    rating: 4.8,
    reviews: 45,
    isBestSeller: true
  },
  {
    id: "p2",
    name: "وحدة إضاءة \"الصحراء\" المنسوجة",
    slug: "sahara-woven-pendant-light",
    price: 2500,
    originalPrice: 3000,
    description: "أضف الدفء فوراً إلى غرفة الطعام أو النوم الخاصة بك. وحدة إضاءة منسوجة يدوياً من سعف النخيل الطبيعي، توزع ضوءاً ذهبياً ناعماً يحول مساحتك إلى واحة هادئة.",
    shortDescription: "وحدة إضاءة كبيرة منسوجة يدوياً من سعف النخيل.",
    category: "إضاءة",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "مواد طبيعية من النخيل مصادرها أخلاقية",
      "توزيع إضاءة ناعم ومحيط",
      "يتضمن سلك مضفر أسود قابل للتعديل",
      "الأبعاد: القطر 50 سم"
    ],
    stock: 5,
    rating: 4.9,
    reviews: 82,
    isBestSeller: true
  },
  {
    id: "p3",
    name: "سجادة \"الواحة\" بارزة الملمس",
    slug: "oasis-abstract-tufted-rug",
    price: 3800,
    originalPrice: 4500,
    description: "اخطُ على راحة تشبه السحاب. تتميز سجادة الواحة بكثبان رملية تجريدية مستوحاة من الصحراء المصرية، صُنعت من مزيج من الصوف والقطن عالي الوبر لتمنحك إحساساً فائق النعومة تحت قدميك.",
    shortDescription: "سجادة ناعمة وفخمة بتصميم تجريدي مستوحى من الكثبان الرملية.",
    category: "قطع أثاث",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "مزيج صوف معنقد يدوياً",
      "ارتفاع وبر سميك وفخم (2 سم)",
      "لوحة ألوان دافئة من التراكوتا والبيج",
      "المقاس: 160 سم × 230 سم"
    ],
    stock: 8,
    rating: 4.7,
    reviews: 24,
    isBestSeller: false
  },
  {
    id: "p4",
    name: "كرسي \"لونا\" المميز بنسيج البوكليه",
    slug: "luna-boucle-accent-chair",
    price: 6500,
    description: "القطعة الأبرز لقراءة مريحة. منجد بقماش البوكليه العاجي الفاخر، يوفر كرسي لونا تصميماً منحنياً يحتضن الجالس ليعطي مظهراً أنيقاً ومريحاً للغاية في نفس الوقت.",
    shortDescription: "كرسي منحنٍ فاخر بنسيج بوكليه عاجي.",
    category: "قطع أثاث",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "ملمس نسيج البوكليه فائق النعومة",
      "تصميم منحنٍ ومريح هندسياً",
      "أرجل مخفية من خشب الرماد الصلب",
      "يأتي مجمعاً بالكامل" // CRO: eliminates friction
    ],
    stock: 3,
    rating: 5.0,
    reviews: 18,
    isBestSeller: true
  },
  {
    id: "p5",
    name: "مطبوعات فنية بخطوط تجريدية (طقم من 3)",
    slug: "minimalist-line-art-prints",
    price: 850,
    originalPrice: 1100,
    description: "ارتقِ بجدرانك الفارغة فوراً. هذا الطقم المختار بعناية يتكون من ثلاث مطبوعات فنية مستمرة الخطوط تصور وجوهاً وأشكالاً، مطبوعة على ورق فني سميك وذو ملمس رائع.",
    shortDescription: "لوحات جدارية مجردة من 3 قطع.",
    category: "ديكور حائط",
    image: "https://images.unsplash.com/photo-1582531333333-28c9b21ea7f4?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1582531333333-28c9b21ea7f4?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "مجموعة من ثلاث مطبوعات مقاس 40 × 50 سم",
      "مطبوعة على ورق مضغوط يدوياً بوزن 300 جرام بملمس بارز",
      "لا تتضمن الإطارات (سهلة التنسيق)",
      "حبر مقاوم للبهتان والتلطخ"
    ],
    stock: 25,
    rating: 4.6,
    reviews: 112,
    isBestSeller: false
  },
  {
    id: "p6",
    name: "طقم \"النيل\" المضلع الزجاجي",
    slug: "nile-ribbed-glass-carafe-set",
    price: 1400,
    description: "اجعل تقديم الماء أنيقاً. يتميز طقم النيل بدورق زجاجي مضلع من البورسليكات يليق بوضعه على الطاولة الجانبية للسرير أو طاولة الطعام، ويأتي مع كوبين متطابقين قابلين للتكديس.",
    shortDescription: "دورق زجاجي أنيق مضلع مع كوبين.",
    category: "إكسسوارات ديكور",
    image: "https://images.unsplash.com/photo-1626301389868-b76b2c2eb67e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1626301389868-b76b2c2eb67e?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "زجاج بورسليكات عالي الجودة ومقاوم للحرارة",
      "يشمل دورقاً (1.2 لتر) وكوبين (250 مل)",
      "تصميم عصري مخدد",
      "آمن للغسل في غسالة الأطباق"
    ],
    stock: 18,
    rating: 4.9,
    reviews: 56,
    isBestSeller: true
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
