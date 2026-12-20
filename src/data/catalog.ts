import type { Lang } from "@/components/language-provider";
import { siteConfig } from "@/lib/site-config";

export type BiText = {
  ar: string;
  en: string;
};

export function pick(text: BiText, lang: Lang): string {
  return text[lang];
}

export type ProductCategory = "ro" | "di" | "filtration" | "treatment" | "sterilization";

export type RoModel = {
  capacityNum: number;
  capacity: BiText;
  maxTds: string;
  power: BiText;
  membranes: BiText;
  membraneSize: BiText;
  image: string;
};

export type ProductSubSystem = {
  name: BiText;
  code?: string;
  summary: BiText;
  image?: string;
  specs: { label: BiText; value: BiText }[];
};

export type ProductItem = {
  slug: string;
  index: string;
  category: ProductCategory;
  categoryLabel: BiText;
  title: BiText;
  englishTitle: string;
  shortDesc: BiText;
  description: BiText;
  capacityRange: BiText;
  image: string;
  highlights: BiText[];
  applications: BiText[];
  subSystems?: ProductSubSystem[];
};

export type SparePartCategory = {
  id: string;
  title: BiText;
  description: BiText;
  image: string;
};

export type ProjectSectorKey = "poultry" | "industrial" | "agriculture" | "charity" | "medical";

export type ProjectRecord = {
  id: number;
  client: string;
  clientEn: string;
  capacity: string;
  capacityEn: string;
  location: string;
  locationEn: string;
  region: string;
  regionEn: string;
  sectorKey: ProjectSectorKey;
};

export type FeaturedProjectCard = {
  id: string;
  image: string;
  tag: BiText;
  title: BiText;
  location: BiText;
  capacity: BiText;
};

export const SECTOR_LABELS: Record<ProjectSectorKey, BiText> = {
  poultry: { ar: "دواجن", en: "Poultry" },
  industrial: { ar: "صناعي", en: "Industrial" },
  agriculture: { ar: "زراعي وحيواني", en: "Agriculture & Livestock" },
  charity: { ar: "خيري وشرب", en: "Drinking & Charity" },
  medical: { ar: "طبي وعقاري", en: "Medical & Commercial" },
};

export const companyInfo = {
  name: {
    ar: "أكوا كير لأنظمة معالجة المياه",
    en: "AQUA CARE For Water Treatment",
  } satisfies BiText,
  wordmark: "AQUA CARE",
  experienceYears: 15,
  phones: ["01098816777", "01125407060"],
  whatsapp: siteConfig.whatsappNumber || "201098816777",
  address: {
    ar: "القاهرة — المقطم، الهضبة الوسطى، الحي الرابع، شارع البطل متفرع من شارع السنترال، برج خطاب",
    en: "Cairo — Mokattam, Middle Plateau, 4th District, Al-Batal St. off Central St., Khattab Tower",
  } satisfies BiText,
  shortDesc: {
    ar: "شركة متخصصة في تصميم وتنفيذ محطات تحلية وأنظمة معالجة المياه بمختلف قدراتها، بخبرة تتجاوز 15 عاماً في خدمة القطاعات الصناعية والزراعية والداجنية والتجارية.",
    en: "Specialized in designing and building desalination plants and water treatment systems across capacities, backed by 15+ years serving industrial, agricultural, poultry, and commercial sectors.",
  } satisfies BiText,
  pillars: [
    {
      title: { ar: "خبرة متخصصة", en: "Specialized Expertise" },
      description: {
        ar: "خبرة تتجاوز 15 عاماً في تصميم وتنفيذ حلول متكاملة لمعالجة وتحلية المياه تناسب مختلف القطاعات الصناعية والزراعية والتجارية.",
        en: "Over 15 years of hands-on experience designing and delivering complete water treatment and desalination solutions across sectors.",
      },
    },
    {
      title: { ar: "حلول متكاملة", en: "Complete Turnkey Systems" },
      description: {
        ar: "محطات تحلية مياه، وحدات معالجة، وأنظمة فلترة وتعقيم متطورة مع الالتزام بالمعايير الهندسية في التنفيذ والتشغيل.",
        en: "RO desalination plants, treatment skids, filtration, and sterilization units built to disciplined engineering standards.",
      },
    },
    {
      title: { ar: "دعم مستمر", en: "Ongoing Technical Support" },
      description: {
        ar: "خدمة ما بعد البيع، الصيانة الدورية المجدولة، والاستشارات الفنية المستمرة لضمان كفاءة التشغيل طويلة الأمد.",
        en: "Scheduled maintenance, original spare parts, operator training, and continuous engineering support for long-term reliability.",
      },
    },
  ],
  values: [
    {
      index: "01",
      icon: "shield",
      title: { ar: "الجودة", en: "Engineering Quality" },
      description: {
        ar: "تبدأ الجودة من اختيار المكونات والتصميم المحكم والمواصفات التشغيلية الدقيقة، وتنتهي باختبار الأداء وتوثيق كفاءة التشغيل بعد التسليم.",
        en: "Quality starts with careful component selection and precise hydraulic sizing, verified through commissioning checks after installation.",
      },
    },
    {
      index: "02",
      icon: "chart",
      title: { ar: "الأسعار التنافسية", en: "Transparent Cost Value" },
      description: {
        ar: "نقدم عروض أسعار مبنية على تحليل تكلفة حقيقي وتصميم هندسي يقلل النفقات التشغيلية بما يتناسب مع حجم المشروع وميزانيته.",
        en: "Proposals built on real cost analysis and smart system sizing to reduce operating expenses and fit each project's budget.",
      },
    },
    {
      index: "03",
      icon: "check",
      title: { ar: "سرعة التنفيذ", en: "Fast Execution" },
      description: {
        ar: "نعتمد جداول زمنية واضحة، وتجهيز أجزاء مسبق، وفرق تركيب مدربة، ولوجستيات منسقة لتقليل زمن التوصيل والتركيب دون الإخلال بالدقة.",
        en: "Clear schedules, pre-assembled skids, trained installation crews, and coordinated logistics minimize downtime without cutting corners.",
      },
    },
    {
      index: "04",
      icon: "flask",
      title: { ar: "التكنولوجيا الحديثة", en: "Modern Technology" },
      description: {
        ar: "نستخدم أحدث أنظمة التناضح العكسي (RO) ومراحل التنقية المتعددة والتحكم الرقمي لمراقبة الأداء لحظة بلحظة وتحسين كفاءة استهلاك الطاقة.",
        en: "Modern RO membrane trains, multi-stage filtration, and digital control panels monitor water quality and energy use continuously.",
      },
    },
  ],
  team: [
    {
      title: { ar: "فريق هندسي متخصص", en: "Specialized Engineering Team" },
      description: {
        ar: "مهندسون ذوو خبرة في تصميم وتشغيل محطات التحلية ومعالجة المياه، يتابعون التنفيذ خطوة بخطوة لضمان الكفاءة والجودة لكل قطاع.",
        en: "Experienced water engineers designing plants and supervising execution step by step to ensure reliable output for every sector.",
      },
      image: "/images/team/team-engineers-logo.jpg",
    },
    {
      title: { ar: "فريق فني مدرب", en: "Trained Field Technicians" },
      description: {
        ar: "فنيون مدربون على أعلى مستوى في التركيب والتشغيل والصيانة الميدانية، يعملون بدقة واحترافية لحل أي تحدٍ تشغيلي بسرعة.",
        en: "Skilled field technicians handling installation, commissioning, and preventive maintenance with precision and fast turnaround.",
      },
      image: "/images/team/team-technicians-logo.jpg",
    },
    {
      title: { ar: "فريق متابعة وخدمة عملاء", en: "Follow-Up & Customer Care" },
      description: {
        ar: "علاقتنا بالعميل لا تنتهي عند التسليم؛ قسم المتابعة وخدمة العملاء جاهز للرد على الاستفسارات وتقديم الدعم الفني المستمر.",
        en: "Our relationship continues after handover, with a dedicated support desk answering inquiries and coordinating ongoing care.",
      },
      image: "/images/team/team-support-logo.jpg",
    },
  ],
  afterSales: [
    {
      number: "01",
      title: { ar: "قطع غيار أصلية", en: "Original Spare Parts" },
      description: {
        ar: "نوفر جميع قطع الغيار ومستهلكات التشغيل في أسرع وقت لضمان استمرارية عمل المحطات دون أي تأخير أو توقف للإنتاج.",
        en: "Fast supply of genuine spare parts and consumables to keep plants running without production delays.",
      },
    },
    {
      number: "02",
      title: { ar: "صيانة دورية", en: "Scheduled Maintenance" },
      description: {
        ar: "خطط صيانة مجدولة وزيارات دورية لفحص كفاءة المحطة وتغيير المستهلكات في وقتها لمنع أي أعطال مفاجئة.",
        en: "Planned inspection visits to check plant performance and replace consumables on time to prevent unexpected faults.",
      },
    },
    {
      number: "03",
      title: { ar: "تدريب فني", en: "Operator Training" },
      description: {
        ar: "تدريب عملي ونظري للعمالة والفنيين على التشغيل السليم والمتابعة اليومية والتعامل المبدئي مع الطوارئ.",
        en: "Practical and theoretical training for client operators covering daily checks, safe operation, and first-line troubleshooting.",
      },
    },
    {
      number: "04",
      title: { ar: "دعم فني 24 ساعة", en: "24/7 Technical Support" },
      description: {
        ar: "فريق الدعم الفني متاح على مدار الساعة طوال أيام الأسبوع للرد على الاستفسارات وتقديم الحلول الفورية والجولات الميدانية الطارئة.",
        en: "Round-the-clock technical support for urgent guidance, rapid troubleshooting, and emergency field visits.",
      },
    },
  ],
} as const;

export const navigationLinks = [
  { label: { ar: "الرئيسية", en: "Home" }, href: "/" },
  { label: { ar: "من نحن", en: "About" }, href: "/about" },
  { label: { ar: "المنتجات", en: "Products" }, href: "/products" },
  { label: { ar: "سابقة الأعمال", en: "Projects" }, href: "/projects" },
  { label: { ar: "اتصل بنا", en: "Contact" }, href: "/contact" },
] as const;

export const trustHighlights: readonly BiText[] = [
  { ar: "خبرة تتجاوز 15 عاماً في السوق المصري", en: "15+ years of water engineering experience" },
  { ar: "70 مشروعاً موثقاً في مختلف المحافظات", en: "70 documented plants across Egypt" },
  { ar: "قدرات قياسية من 3 حتى 500 م³/يوم", en: "Capacities from 3 to 500 m³/day" },
  { ar: "دعم فني وصيانة ميدانية 24 ساعة", en: "24/7 technical support & field service" },
];

export const sectorsServed = [
  {
    id: "poultry",
    index: "01",
    icon: "bird",
    image: "/images/sectors/sector-poultry.jpg",
    title: { ar: "الإنتاج الداجني", en: "Poultry Farms" },
    description: {
      ar: "توفير مياه آمنة ومتجددة تحافظ على صحة الطيور وتدعم استمرارية الإنتاج.",
      en: "Safe, consistent drinking water systems supporting flock health and steady farm output.",
    },
  },
  {
    id: "livestock",
    index: "02",
    icon: "shield",
    image: "/images/sectors/sector-livestock.jpg",
    title: { ar: "مزارع الإنتاج الحيواني", en: "Livestock Farms" },
    description: {
      ar: "توفير مياه نقية وصحية تساهم في رفع كفاءة الإنتاج الحيواني وضمان صحة القطيع.",
      en: "Clean, balanced water treatment tailored for herd health and livestock productivity.",
    },
  },
  {
    id: "agriculture",
    index: "03",
    icon: "sprout",
    image: "/images/sectors/sector-agriculture.jpg",
    title: { ar: "الأراضي الزراعية والري", en: "Agriculture & Irrigation" },
    description: {
      ar: "أنظمة تحلية ومعالجة مياه تساعد على استدامة الموارد وتحسين جودة المحاصيل.",
      en: "Desalination and filtration solutions that sustain water resources and crop quality.",
    },
  },
  {
    id: "food",
    index: "04",
    icon: "factory",
    image: "/images/sectors/sector-food-beverage.jpg",
    title: { ar: "مصانع الأغذية والمشروبات", en: "Food & Beverage Plants" },
    description: {
      ar: "مياه نقية بمعايير عالمية تضمن جودة وسلامة المنتجات الغذائية.",
      en: "Purified process water engineered to protect food and beverage production standards.",
    },
  },
  {
    id: "cosmetics",
    index: "05",
    icon: "flask",
    image: "/images/sectors/sector-cosmetics.jpg",
    title: { ar: "مصانع مستحضرات التجميل", en: "Cosmetics Manufacturing" },
    description: {
      ar: "تكنولوجيا مياه نقية ومقطرة تلبي متطلبات التصنيع الدقيقة في مجال الكوزماتكس.",
      en: "High-purity and deionized water systems built for sensitive cosmetic formulations.",
    },
  },
  {
    id: "medical",
    index: "06",
    icon: "check",
    image: "/images/sectors/sector-medical.jpg",
    title: { ar: "المستشفيات والقطاع الطبي", en: "Hospitals & Medical" },
    description: {
      ar: "حلول مائية معقمة وموثوقة لدعم الخدمات الصحية والعلاجية والعيادات.",
      en: "Reliable sterilized and demineralized water solutions for clinics and healthcare.",
    },
  },
  {
    id: "charity",
    index: "07",
    icon: "water",
    image: "/images/sectors/sector-charity.jpg",
    title: { ar: "المؤسسات والأعمال الخيرية", en: "Charity & Drinking Water" },
    description: {
      ar: "مشروعات متكاملة توفر مياه شرب نقية للمجتمعات والقرى الأكثر احتياجاً.",
      en: "Turnkey community drinking-water stations serving underserved villages and towns.",
    },
  },
] as const;

export const roModels: readonly RoModel[] = [
  {
    capacityNum: 3,
    capacity: { ar: "3 م³/يوم", en: "3 m³/day" },
    maxTds: "1,200 ppm",
    power: { ar: "2.5 ك.وات / الساعة", en: "2.5 kW/h" },
    membranes: { ar: "1 غشاء", en: "1 Membrane" },
    membraneSize: { ar: "2 بوصة", en: "2 inch" },
    image: "/images/products/ro-3.jpg",
  },
  {
    capacityNum: 5,
    capacity: { ar: "5 م³/يوم", en: "5 m³/day" },
    maxTds: "2,500 ppm",
    power: { ar: "3 ك.وات / الساعة", en: "3 kW/h" },
    membranes: { ar: "1 غشاء", en: "1 Membrane" },
    membraneSize: { ar: "4 بوصة", en: "4 inch" },
    image: "/images/products/ro-5.jpg",
  },
  {
    capacityNum: 10,
    capacity: { ar: "10 م³/يوم", en: "10 m³/day" },
    maxTds: "4,000 ppm",
    power: { ar: "3.5 ك.وات / الساعة", en: "3.5 kW/h" },
    membranes: { ar: "2 غشاء", en: "2 Membranes" },
    membraneSize: { ar: "4 بوصة", en: "4 inch" },
    image: "/images/products/ro-10.jpg",
  },
  {
    capacityNum: 25,
    capacity: { ar: "25 م³/يوم", en: "25 m³/day" },
    maxTds: "5,000 ppm",
    power: { ar: "4.5 ك.وات / الساعة", en: "4.5 kW/h" },
    membranes: { ar: "5 أغشية", en: "5 Membranes" },
    membraneSize: { ar: "5 بوصة", en: "5 inch" },
    image: "/images/products/ro-25.jpg",
  },
  {
    capacityNum: 50,
    capacity: { ar: "50 م³/يوم", en: "50 m³/day" },
    maxTds: "10,000 ppm",
    power: { ar: "7 ك.وات / الساعة", en: "7 kW/h" },
    membranes: { ar: "2 غشاء", en: "2 Membranes" },
    membraneSize: { ar: "8 بوصة", en: "8 inch" },
    image: "/images/products/ro-50.jpg",
  },
  {
    capacityNum: 75,
    capacity: { ar: "75 م³/يوم", en: "75 m³/day" },
    maxTds: "11,000 ppm",
    power: { ar: "10 ك.وات / الساعة", en: "10 kW/h" },
    membranes: { ar: "3 أغشية", en: "3 Membranes" },
    membraneSize: { ar: "8 بوصة", en: "8 inch" },
    image: "/images/products/ro-75.jpg",
  },
  {
    capacityNum: 100,
    capacity: { ar: "100 م³/يوم", en: "100 m³/day" },
    maxTds: "11,000 ppm",
    power: { ar: "10 ك.وات / الساعة", en: "10 kW/h" },
    membranes: { ar: "4 أغشية", en: "4 Membranes" },
    membraneSize: { ar: "8 بوصة", en: "8 inch" },
    image: "/images/products/ro-100.jpg",
  },
  {
    capacityNum: 150,
    capacity: { ar: "150 م³/يوم", en: "150 m³/day" },
    maxTds: "11,000 ppm",
    power: { ar: "25 ك.وات / الساعة", en: "25 kW/h" },
    membranes: { ar: "6 أغشية", en: "6 Membranes" },
    membraneSize: { ar: "8 بوصة", en: "8 inch" },
    image: "/images/products/ro-150.jpg",
  },
  {
    capacityNum: 200,
    capacity: { ar: "200 م³/يوم", en: "200 m³/day" },
    maxTds: "11,000 ppm",
    power: { ar: "35 ك.وات / الساعة", en: "35 kW/h" },
    membranes: { ar: "8 أغشية", en: "8 Membranes" },
    membraneSize: { ar: "8 بوصة", en: "8 inch" },
    image: "/images/products/ro-200.jpg",
  },
];

export const catalogProducts: readonly ProductItem[] = [
  {
    slug: "ro-systems",
    index: "01",
    category: "ro",
    categoryLabel: { ar: "التناضح العكسي", en: "Reverse Osmosis" },
    title: { ar: "أنظمة التناضح العكسي (RO)", en: "Reverse Osmosis (RO) Systems" },
    englishTitle: "Reverse Osmosis (RO) Systems",
    shortDesc: {
      ar: "محطات تحلية متكاملة بقدرات قياسية من 3 حتى 200 م³/يوم، وتصميمات خاصة حتى 500 م³/يوم لأملاح حتى 11,000 ppm.",
      en: "Complete desalination plants from 3 to 200 m³/day standard (custom up to 500 m³/day) handling up to 11,000 ppm TDS.",
    },
    description: {
      ar: "تصميم وتنفيذ محطات التناضح العكسي لتحلية مياه الآبار والمياه المالحة بأغشية 4 و8 بوصة ولوحات تحكم رقمية وعدادات ضغط وتدفق، بقدرات قياسية متعددة تناسب المزارع والمصانع والمشروعات الخيرية.",
      en: "Engineered brackish-water RO skids featuring 4\" and 8\" membranes, digital instrumentation, stainless frames, and pre-treatment trains sized for farms, factories, and drinking-water stations.",
    },
    capacityRange: {
      ar: "3 – 200 م³/يوم",
      en: "3 – 200 m³/day",
    },
    image: "/images/products/ro-200.jpg",
    highlights: [
      { ar: "9 قدرات قياسية جاهزة من 3 حتى 200 م³/يوم", en: "9 standard models from 3 to 200 m³/day" },
      { ar: "تتحمل نسب أملاح (TDS) من 1,200 حتى 11,000 جزء في المليون", en: "Feedwater TDS tolerance from 1,200 to 11,000 ppm" },
      { ar: "شاسيه ستانلس ستيل ولوحة تحكم وعدادات ضغط وتدفق", en: "Stainless-steel skid with control panel and flow/pressure gauges" },
      { ar: "معالجة أولية متكاملة (فلاتر رملي وكربوني وحقن كيميائي)", en: "Integrated pre-treatment (sand, carbon, and dosing)" },
    ],
    applications: [
      { ar: "مزارع الدواجن والإنتاج الحيواني", en: "Poultry & Livestock Farms" },
      { ar: "الأراضي الزراعية والري", en: "Agriculture & Irrigation" },
      { ar: "المصانع الغذائية", en: "Food & Beverage Plants" },
      { ar: "المشروعات الخيرية ومياه الشرب", en: "Drinking Water & Charity" },
    ],
  },
  {
    slug: "distilled-water",
    index: "02",
    category: "di",
    categoryLabel: { ar: "المياه المقطرة", en: "Deionized Water" },
    title: { ar: "أنظمة المياه المقطرة وإزالة الأيونات", en: "Deionization & Distilled Water" },
    englishTitle: "Deionization & Distilled Water Systems",
    shortDesc: {
      ar: "محطة تحلية 5 م³/يوم مزودة بوحدة ميكسد بيد (Mixed Bed) لإزالة الأملاح والوصول لنسبة زيرو أملاح.",
      en: "5 m³/day RO plant paired with a Mixed Bed polisher for complete demineralization and zero-TDS output.",
    },
    description: {
      ar: "منظومة متكاملة تجمع بين التناضح العكسي (RO) ووحدة التبادل الأيوني (Mixed Bed) لإنتاج مياه مقطرة خالية من الأملاح مخصصة للتطبيقات الطبية ومصانع مستحضرات التجميل والصناعات الكيميائية.",
      en: "Integrated RO + Mixed Bed deionization system delivering salt-free water tailored for clinics, cosmetics factories, laboratories, and chemical manufacturing.",
    },
    capacityRange: {
      ar: "5 م³/يوم (وحتى 24 م³/يوم)",
      en: "5 m³/day (up to 24 m³/day)",
    },
    image: "/images/products/di-5.jpg",
    highlights: [
      { ar: "قدرة إنتاجية قياسية 5 م³/يوم", en: "Standard 5 m³/day production capacity" },
      { ar: "أقصى نسبة أملاح دخول (TDS): 2,500 جزء في المليون", en: "Maximum inlet TDS: 2,500 ppm" },
      { ar: "القدرة الكهربائية: 3 كيلو وات / الساعة — غشاء 4 بوصة", en: "Power: 3 kW/h — 1 × 4-inch RO membrane" },
      { ar: "وحدة ميكسد بيد (Mixed Bed) للوصول لنسبة زيرو أملاح", en: "Mixed Bed ion-exchange vessel for zero-TDS water" },
    ],
    applications: [
      { ar: "مصانع مستحضرات التجميل والعطور", en: "Cosmetics & Perfumes" },
      { ar: "المستشفيات والعيادات", en: "Hospitals & Clinics" },
      { ar: "الصناعات الدوائية والكيميائية", en: "Chemical & Pharma" },
      { ar: "المعامل والغلايات", en: "Labs & Boilers" },
    ],
    subSystems: [
      {
        name: { ar: "محطة مياه مقطرة 5 م³/يوم + وحدة ميكسد بيد", en: "5 m³/day DI Plant + Mixed Bed" },
        code: "DI-5",
        summary: {
          ar: "وحدة متكاملة لإزالة الأملاح بالكامل والوصول لنسبة زيرو أملاح.",
          en: "Integrated unit removing dissolved salts to achieve zero-TDS distilled-grade water.",
        },
        specs: [
          { label: { ar: "القدرة الإنتاجية", en: "Capacity" }, value: { ar: "5 م³/يوم", en: "5 m³/day" } },
          { label: { ar: "أقصى نسبة أملاح (TDS)", en: "Max Feed TDS" }, value: { ar: "2,500 جزء في المليون", en: "2,500 ppm" } },
          { label: { ar: "القدرة الكهربائية", en: "Power" }, value: { ar: "3 كيلو وات / الساعة", en: "3 kW/h" } },
          { label: { ar: "الأغشية", en: "Membranes" }, value: { ar: "1 غشاء — مقاس 4 بوصة", en: "1 × 4-inch membrane" } },
          { label: { ar: "المرحلة التكميلية", en: "Polishing Stage" }, value: { ar: "وحدة ميكسد بيد (Mixed Bed) لزيرو أملاح", en: "Mixed Bed unit (Zero TDS)" } },
        ],
      },
    ],
  },
  {
    slug: "filtration-systems",
    index: "03",
    category: "filtration",
    categoryLabel: { ar: "الفلترة والتنقية", en: "Filtration" },
    title: { ar: "أنظمة الفلترة والتنقية", en: "Multi-Stage Filtration Systems" },
    englishTitle: "Filtration Systems",
    shortDesc: {
      ar: "أنظمة فلتريشن بقدرات 3 و10 م³/ساعة لإزالة الشوائب والعكارة والرائحة والميكروبات.",
      en: "3 and 10 m³/hour sand, carbon, and micron filtration skids removing turbidity, odor, chlorine, and sediment.",
    },
    description: {
      ar: "وحدات فلترة متعددة المراحل تتكون من فلتر رملي وفلتر كربوني وفلتر ميكروني مع هدود تحكم أوتوماتيكية، لإزالة العكارة والرواسب والكلور والرائحة وتحسين جودة المياه للاستخدامات السكنية والزراعية والصناعية.",
      en: "Multi-stage filtration systems pairing FRP sand and activated carbon vessels with micron housings and automatic backwash heads for residential, agricultural, and industrial use.",
    },
    capacityRange: {
      ar: "3 – 10 م³/ساعة",
      en: "3 – 10 m³/hour",
    },
    image: "/images/products/filtration-10.jpg",
    highlights: [
      { ar: "إزالة الشوائب والعكارة والرواسب العالقة", en: "Removes suspended solids, silt, and turbidity" },
      { ar: "فلتر كربوني لإزالة الطعم والرائحة والكلور", en: "Activated carbon removes odor, taste, and chlorine" },
      { ar: "متوفرة بقدرتين قياسيتين: 3 م³/ساعة و10 م³/ساعة", en: "Available in 3 m³/h and 10 m³/h standard units" },
      { ar: "هدود تحكم أوتوماتيكية للغسيل العكسي", en: "Automatic multiport backwash control valves" },
    ],
    applications: [
      { ar: "الفلل والمنشآت السكنية", en: "Villas & Residential" },
      { ar: "مزارع الدواجن والري", en: "Poultry & Irrigation" },
      { ar: "المعالجة الأولية قبل محطات RO", en: "RO Pre-Treatment" },
      { ar: "المصانع الغذائية", en: "Food Processing" },
    ],
    subSystems: [
      {
        name: { ar: "نظام فلتريشن 3 م³/ساعة", en: "3 m³/hour Filtration Unit" },
        code: "FIL-3",
        summary: {
          ar: "فلتر رملي وكربوني وفلتر ميكروني ومضخة تغذية بقدرة 3 متر مكعب في الساعة.",
          en: "Sand, carbon, and micron filtration skid with feed pump rated at 3 m³/hour.",
        },
        image: "/images/products/filtration-3.jpg",
        specs: [
          { label: { ar: "القدرة الإنتاجية", en: "Capacity" }, value: { ar: "3 م³/ساعة", en: "3 m³/hour" } },
          { label: { ar: "الوظيفة", en: "Function" }, value: { ar: "إزالة الشوائب والعكارة والرائحة والميكروبات", en: "Turbidity, sediment, odor, and microbe removal" } },
          { label: { ar: "المكونات الأساسية", en: "Components" }, value: { ar: "فلتر رملي + فلتر كربوني + هاوسنج ميكروني + وحدة تحكم", en: "Sand + Carbon + Micron housing + Control head" } },
        ],
      },
      {
        name: { ar: "نظام فلتريشن 10 م³/ساعة", en: "10 m³/hour Filtration Unit" },
        code: "FIL-10",
        summary: {
          ar: "وحدة فلترة عالية التدفق للمنشآت والمزارع بقدرة 10 متر مكعب في الساعة.",
          en: "High-flow sand and carbon filtration system rated at 10 m³/hour for farms and facilities.",
        },
        image: "/images/products/filtration-10.jpg",
        specs: [
          { label: { ar: "القدرة الإنتاجية", en: "Capacity" }, value: { ar: "10 م³/ساعة", en: "10 m³/hour" } },
          { label: { ar: "الوظيفة", en: "Function" }, value: { ar: "إزالة الشوائب والعكارة والرائحة والميكروبات", en: "Turbidity, sediment, odor, and microbe removal" } },
          { label: { ar: "المكونات الأساسية", en: "Components" }, value: { ar: "فلتر رملي + فلتر كربوني + هدود أوتوماتيكية + مضخة", en: "Sand + Carbon + Auto valves + Feed pump" } },
        ],
      },
    ],
  },
  {
    slug: "water-softeners",
    index: "04",
    category: "treatment",
    categoryLabel: { ar: "إزالة العسر", en: "Softening" },
    title: { ar: "أنظمة إزالة العسر الكلي من المياه", en: "Water Softener Systems" },
    englishTitle: "Water Softeners Systems",
    shortDesc: {
      ar: "نظام لإزالة العسورة والتكلسات من الماء بإزالة أملاح الكالسيوم والمغنيسيوم.",
      en: "Ion-exchange water softeners eliminating calcium and magnesium hardness to prevent scale buildup.",
    },
    description: {
      ar: "وحدات إزالة العسر (Softeners) تعمل بتقنية التبادل الأيوني عبر ريزين متخصص وخزان ملح للتنشيط الأوتوماتيكي، لحماية الغلايات والمبادلات الحرارية والمعدات الصناعية وشبكات المياه من التكلسات.",
      en: "Automatic resin-based ion-exchange softeners paired with brine regeneration tanks to protect boilers, heat exchangers, production lines, and plumbing from lime scale.",
    },
    capacityRange: {
      ar: "تصميم حسب التدفق ونسبة العسر",
      en: "Custom-sized by flow & hardness",
    },
    image: "/images/products/softener.jpg",
    highlights: [
      { ar: "إزالة أملاح الكالسيوم والمغنيسيوم المسببة للعسورة", en: "Removes calcium and magnesium hardness ions" },
      { ar: "حماية الغلايات وخطوط الإنتاج والمواسير من التكلس", en: "Protects boilers, heaters, and piping from scaling" },
      { ar: "خزان ريزين (Mineral Tank) + خزان ملح (Brine Tank)", en: "FRP mineral resin tank + salt brine tank" },
      { ar: "صمام تحكم أوتوماتيكي لدورات التنشيط", en: "Programmed automatic regeneration control valve" },
    ],
    applications: [
      { ar: "مصانع الأعلاف والغلايات", en: "Feed Mills & Boilers" },
      { ar: "الفنادق والمغاسل", en: "Hotels & Laundries" },
      { ar: "المعالجة الأولية للعمليات الصناعية", en: "Industrial Pre-Treatment" },
      { ar: "المجمعات السكنية", en: "Residential Complexes" },
    ],
    subSystems: [
      {
        name: { ar: "وحدة إزالة العسر الكلي (Water Softener)", en: "Automatic Water Softener Unit" },
        code: "SOFT",
        summary: {
          ar: "إزالة أملاح الكالسيوم والمغنيسيوم ومنع التكلسات في الشبكات والغلايات.",
          en: "Eliminates calcium and magnesium ions to stop scale formation across networks and boilers.",
        },
        specs: [
          { label: { ar: "آلية العمل", en: "Mechanism" }, value: { ar: "تبادل أيوني عبر حبيبات الريزين (Resin Beads)", en: "Cation ion exchange via resin beads" } },
          { label: { ar: "التنشيط", en: "Regeneration" }, value: { ar: "خزان محلول ملحي بصمام عائم أوتوماتيكي", en: "Brine tank with float-controlled valve" } },
          { label: { ar: "التحكم", en: "Control" }, value: { ar: "صمام تحكم رقمي مبرمج للغسيل والتنشيط", en: "Digital timer/meter control valve" } },
        ],
      },
    ],
  },
  {
    slug: "iron-manganese",
    index: "05",
    category: "treatment",
    categoryLabel: { ar: "إزالة الحديد والمنجنيز", en: "Iron & Manganese" },
    title: { ar: "أنظمة إزالة الحديد والمنجنيز", en: "Iron & Manganese Removal" },
    englishTitle: "Iron & Manganese Removal Systems",
    shortDesc: {
      ar: "أنظمة متخصصة (Birm Filter / Green Sand / DMI) يتم اختيارها حسب نسبة الحديد والمنجنيز في المياه.",
      en: "Targeted well-water filtration using Birm, Green Sand, or DMI media matched to water analysis.",
    },
    description: {
      ar: "حلول معالجة مخصصة لمياه الآبار التي تعاني من ارتفاع نسب الحديد والمنجنيز وكبريتيد الهيدروجين، باستخدام وسائط ترشيح عالمية يتم تحديد الأنسب منها بعد تحليل عينة المياه.",
      en: "Purpose-built filtration systems for groundwater rich in iron, manganese, or hydrogen sulfide—selecting Birm, Green Sand, or DMI based on laboratory water testing.",
    },
    capacityRange: {
      ar: "تحديد النظام والقدرة حسب التحليل",
      en: "Configured per lab analysis",
    },
    image: "/images/products/iron-manganese.jpg",
    highlights: [
      { ar: "ثلاث تقنيات معتمدة: Birm وGreen Sand وDMI", en: "Three proven media options: Birm, Green Sand, and DMI" },
      { ar: "إزالة الحديد والمنجنيز المذاب وكبريتيد الهيدروجين", en: "Removes dissolved iron, manganese, and H₂S odor" },
      { ar: "اختيار الوسيط الأنسب بدقة بناءً على تحليل المياه", en: "Media matched accurately to feedwater chemistry" },
      { ar: "حماية أغشية التناضح العكسي وشبكات الري من الانسداد", en: "Prevents fouling in RO membranes and drip irrigation" },
    ],
    applications: [
      { ar: "مياه الآبار الجوفية", en: "Groundwater Wells" },
      { ar: "المزارع وشبكات الري بالتنقيط", en: "Farms & Drip Irrigation" },
      { ar: "المعالجة الأولية قبل محطات RO", en: "RO Pre-Treatment" },
      { ar: "المنشآت الصناعية", en: "Industrial Facilities" },
    ],
    subSystems: [
      {
        name: { ar: "بيرم فلتر (Birm Filter)", en: "Birm Filter" },
        code: "BIRM",
        summary: {
          ar: "وسيط ترشيح عالي الكفاءة يُستخدم في معالجة المياه، خاصة مياه الآبار، لإزالة الحديد والمنجنيز المذاب.",
          en: "High-efficiency media especially suited for well water to remove dissolved iron and manganese.",
        },
        specs: [
          { label: { ar: "الاستخدام الرئيسي", en: "Primary Use" }, value: { ar: "إزالة الحديد والمنجنيز المذاب من مياه الآبار", en: "Dissolved iron and manganese removal" } },
          { label: { ar: "الميزة", en: "Key Advantage" }, value: { ar: "كفاءة ترشيح عالية وتكلفة تشغيل اقتصادية", en: "High efficiency with low operating cost" } },
        ],
      },
      {
        name: { ar: "جرين ساند (Green Sand)", en: "Green Sand" },
        code: "GS",
        summary: {
          ar: "وسيط ترشيح فعال لإزالة الحديد والمنجنيز وكبريتيد الهيدروجين من المياه.",
          en: "Proven filtration medium targeting iron, manganese, and hydrogen sulfide odors.",
        },
        specs: [
          { label: { ar: "الاستخدام الرئيسي", en: "Primary Use" }, value: { ar: "إزالة الحديد والمنجنيز وكبريتيد الهيدروجين", en: "Iron, manganese & H₂S removal" } },
          { label: { ar: "الميزة", en: "Key Advantage" }, value: { ar: "معالجة متكاملة للمياه الجوفية عالية التركيز", en: "Reliable for high-concentration groundwater" } },
        ],
      },
      {
        name: { ar: "دي إم آي (DMI)", en: "DMI Media" },
        code: "DMI",
        summary: {
          ar: "مصممة لإزالة الحديد والمنجنيز والزرنيخ بكفاءة عالية من المياه دون الحاجة لبرمنجنات البوتاسيوم.",
          en: "Designed for high-efficiency removal of iron, manganese, and arsenic without potassium permanganate.",
        },
        specs: [
          { label: { ar: "الاستخدام الرئيسي", en: "Primary Use" }, value: { ar: "إزالة الحديد والمنجنيز والزرنيخ", en: "Iron, manganese & arsenic removal" } },
          { label: { ar: "الميزة", en: "Key Advantage" }, value: { ar: "يعمل بدون الحاجة لبرمنجنات البوتاسيوم", en: "No potassium permanganate required" } },
        ],
      },
    ],
  },
  {
    slug: "sterilization-systems",
    index: "06",
    category: "sterilization",
    categoryLabel: { ar: "التعقيم", en: "Sterilization" },
    title: { ar: "أنظمة التعقيم", en: "Water Sterilization Systems" },
    englishTitle: "Sterilization Systems",
    shortDesc: {
      ar: "تعقيم بالكلور، الأشعة فوق البنفسجية (UV)، والأوزون (O₃) حسب استخدام المياه المطلوب.",
      en: "Chlorine dosing, UV chambers, and ozone (O₃) disinfection matched to your water application.",
    },
    description: {
      ar: "منظومات تعقيم متعددة للقضاء على البكتيريا والفيروسات والميكروبات وضمان سلامة المياه للشرب والتصنيع الغذائي والدوائي، مع اختيار التقنية الأنسب لكل تطبيق.",
      en: "Complete disinfection units engineered to neutralize bacteria and microbes for potable water, food plants, hospitals, and poultry networks.",
    },
    capacityRange: {
      ar: "تحديد القدرة حسب التدفق والاستخدام",
      en: "Sized by flow rate & application",
    },
    image: "/images/products/sterilization.jpg",
    highlights: [
      { ar: "تعقيم بحقن الكلور عبر مضخات جرعات دقيقة وخزانات مخصصة", en: "Precision chlorine dosing pumps and chemical tanks" },
      { ar: "تعقيم بالأشعة فوق البنفسجية (UV) بدون إضافة مواد كيميائية", en: "Chemical-free stainless-steel UV disinfection" },
      { ar: "تعقيم بالأوزون (O₃) للمصانع الغذائية وتعبئة المياه", en: "Industrial ozone (O₃) generators for food & bottling" },
      { ar: "اختيار نظام التعقيم المناسب بناءً على طبيعة الاستخدام", en: "Disinfection method tailored to end-use standards" },
    ],
    applications: [
      { ar: "مصانع الأغذية والمشروبات", en: "Food & Beverage" },
      { ar: "محطات مياه الشرب", en: "Drinking Water Plants" },
      { ar: "المستشفيات والمراكز الطبية", en: "Hospitals & Clinics" },
      { ar: "مزارع الدواجن", en: "Poultry Farms" },
    ],
    subSystems: [
      {
        name: { ar: "تعقيم الكلور (Cl)", en: "Chlorine Dosing (Cl)" },
        code: "CL",
        summary: {
          ar: "مضخات حقن جرعات كلور دقيقة مع خزانات تحضير لضمان تعقيم مستمر في شبكات المياه والخزانات.",
          en: "Accurate dosing pumps with solution tanks keeping residual disinfection across storage and pipelines.",
        },
        specs: [
          { label: { ar: "المكونات", en: "Components" }, value: { ar: "مضخة جرعات كلور + خزان محلول + صمام حقن", en: "Dosing pump + tank + injection valve" } },
          { label: { ar: "الميزة", en: "Key Advantage" }, value: { ar: "يحافظ على أثر تعقيم متبقٍ داخل خطوط التوزيع", en: "Maintains residual protection in pipelines" } },
        ],
      },
      {
        name: { ar: "تعقيم الأشعة فوق البنفسجية (UV)", en: "UV Sterilization" },
        code: "UV",
        summary: {
          ar: "وحدات تعقيم ستانلس ستيل تقضي على البكتيريا والميكروبات فورياً دون تغيير طعم أو رائحة المياه.",
          en: "Stainless-steel UV chambers eliminating bacteria immediately with zero taste or odor change.",
        },
        specs: [
          { label: { ar: "المكونات", en: "Components" }, value: { ar: "غرفة ستانلس ستيل + لمبة UV + كوارتز + وحدة تحكم", en: "Stainless chamber + UV lamp + quartz + ballast" } },
          { label: { ar: "الميزة", en: "Key Advantage" }, value: { ar: "تعقيم فوري بدون أي إضافات كيميائية", en: "Instant, chemical-free disinfection" } },
        ],
      },
      {
        name: { ar: "تعقيم الأوزون (O₃)", en: "Ozone Sterilization (O₃)" },
        code: "O3",
        summary: {
          ar: "وحدات توليد أوزون صناعية للتعقيم عالي الكفاءة والأكسدة في التطبيقات الغذائية والطبية.",
          en: "Industrial ozone generator cabinets for high-efficiency disinfection and oxidation.",
        },
        specs: [
          { label: { ar: "المكونات", en: "Components" }, value: { ar: "مولد أوزون ستانلس ستيل + لوحة تحكم وقياس", en: "Stainless ozone generator + control panel" } },
          { label: { ar: "الميزة", en: "Key Advantage" }, value: { ar: "أقوى كفاءة تعقيم وأكسدة دون مخلفات كيميائية", en: "Strongest oxidation with zero chemical residue" } },
        ],
      },
    ],
  },
];

export const spareParts: readonly SparePartCategory[] = [
  {
    id: "feed-pumps",
    title: { ar: "طلمبات مبدئية", en: "Feed & Backwash Pumps" },
    description: {
      ar: "طلمبات تغذية وغسيل عكسي ستانلس ستيل بقدرات وتدفقات متنوعة لتغذية الفلاتر والمحطات.",
      en: "Stainless-steel centrifugal feed and backwash pumps across multiple flow ratings.",
    },
    image: "/images/spare-parts/spare-submersible.jpg",
  },
  {
    id: "filter-vessels",
    title: { ar: "فيزل فلتر (FRP Vessels)", en: "FRP Filter Vessels" },
    description: {
      ar: "أوعية فلاتر فيبرجلاس بمقاسات متعددة للفلاتر الرملية والكربونية وإزالة العسر والحديد.",
      en: "Fiberglass pressure vessels in graduated sizes for sand, carbon, softener, and iron units.",
    },
    image: "/images/spare-parts/spare-vessels.jpg",
  },
  {
    id: "control-valves",
    title: { ar: "أنظمة الهدود (Control Valves)", en: "Control Valves & Heads" },
    description: {
      ar: "هدود تحكم أوتوماتيكية ويدوية للغسيل العكسي وتنشيط وحدات الفلترة والسوفتنر.",
      en: "Automatic digital and manual multiport valves for backwash and resin regeneration.",
    },
    image: "/images/spare-parts/spare-valves.jpg",
  },
  {
    id: "filter-media",
    title: { ar: "ميديا ومواد ترشيح", en: "Filter Media & Resins" },
    description: {
      ar: "كربون نشط (Jacobi)، ريزين تبادل أيوني (Indion)، ووسائط إزالة الحديد (Clack / Birm).",
      en: "Activated carbon, ion-exchange resin, and certified iron-removal filtration media.",
    },
    image: "/images/spare-parts/spare-media.jpg",
  },
  {
    id: "high-pressure-pumps",
    title: { ar: "طلمبات ضغط عالي", en: "High-Pressure RO Pumps" },
    description: {
      ar: "طلمبات طرد مركزي متعددة المراحل (رأسية وأفقية) ستانلس ستيل لمحطات التناضح العكسي.",
      en: "Vertical and horizontal multistage stainless-steel high-pressure pumps for RO plants.",
    },
    image: "/images/spare-parts/spare-highpressure.jpg",
  },
  {
    id: "dosing-systems",
    title: { ar: "أنظمة الحقن الكيميائي", en: "Chemical Dosing Pumps" },
    description: {
      ar: "مضخات حقن رقمية وميكانيكية لحقن مانع الترسيب والكلور ومواد المعالجة الكيميائية.",
      en: "Digital and diaphragm dosing pumps for antiscalant, chlorine, and chemical treatment.",
    },
    image: "/images/spare-parts/spare-dosing.jpg",
  },
  {
    id: "sterilization-parts",
    title: { ar: "مكونات أنظمة التعقيم", en: "UV & Sterilization Parts" },
    description: {
      ar: "وحدات ولمبات الأشعة فوق البنفسجية (UV)، كوارتز، وخزانات ومستهلكات التعقيم.",
      en: "Stainless UV chambers, replacement lamps, quartz sleeves, and electronic ballasts.",
    },
    image: "/images/spare-parts/spare-sterilization.jpg",
  },
  {
    id: "cartridges",
    title: { ar: "خراطيش وهاوسنج ميكرونية", en: "Micron Cartridges & Housings" },
    description: {
      ar: "شمعات ترشيح ميكرونية بمقاسات 10 و20 و40 بوصة وهاوسنج مفرد ومتعدد.",
      en: "Big-Blue housings and spun polypropylene micron cartridges in 10\", 20\", and 40\" sizes.",
    },
    image: "/images/spare-parts/spare-cartridges.jpg",
  },
];

export const processSteps = [
  {
    number: "01",
    title: { ar: "المعالجة الأولية والفلترة", en: "Pre-Treatment & Filtration" },
    description: {
      ar: "طلمبات تغذية مبدئية يليها فلتر رملي وفلتر كربوني لإزالة العكارة والشوائب والكلور والرائحة قبل التنقية الدقيقة.",
      en: "Feed pumps route raw water through sand and carbon vessels to remove turbidity, silt, chlorine, and odor.",
    },
  },
  {
    number: "02",
    title: { ar: "الحقن والترشيح الميكروني", en: "Dosing & Micron Filtration" },
    description: {
      ar: "حقن مانع الترسيب بجرعات دقيقة مع شمعات ميكرونية لحماية الطلمبات والأغشية من التكلس والرواسب الدقيقة.",
      en: "Accurate antiscalant dosing and micron cartridge housings safeguard high-pressure pumps and RO membranes.",
    },
  },
  {
    number: "03",
    title: { ar: "الضغط العالي والتناضح العكسي", en: "High-Pressure RO Desalination" },
    description: {
      ar: "رفع الضغط بطلمبات ستانلس متعددة المراحل وتمرير المياه عبر أغشية 4 و8 بوصة لأملاح تصل حتى 11,000 ppm.",
      en: "Multistage stainless pumps drive water across 4\" and 8\" RO membranes handling feed salinity up to 11,000 ppm.",
    },
  },
  {
    number: "04",
    title: { ar: "التعقيم والدعم المستمر", en: "Sterilization & 24/7 Care" },
    description: {
      ar: "تأمين المياه المنتجة بالكلور أو UV أو الأوزون مع لوحة تحكم رقمية وتدريب وصيانة دورية وقطع غيار أصلية.",
      en: "Final chlorine, UV, or ozone disinfection backed by digital monitoring, operator training, and 24/7 support.",
    },
  },
] as const;

export const faqItems: readonly { q: BiText; a: BiText }[] = [
  {
    q: {
      ar: "ما هي قدرات محطات التناضح العكسي (RO) المتوفرة لديكم؟",
      en: "What RO desalination capacities do you supply?",
    },
    a: {
      ar: "نوفر 9 قدرات قياسية جاهزة من 3 حتى 200 م³/يوم (3، 5، 10، 25، 50، 75، 100، 150، 200 م³/يوم)، مع إمكانية تنفيذ تصميمات خاصة بقدرات تصل إلى 500 م³/يوم كما في سابقة أعمالنا.",
      en: "We supply 9 standard RO capacities from 3 to 200 m³/day (3, 5, 10, 25, 50, 75, 100, 150, 200 m³/day), plus custom-engineered plants up to 500 m³/day as shown in our project record.",
    },
  },
  {
    q: {
      ar: "ما أقصى نسبة أملاح (TDS) يمكن أن تعالجها المحطات؟",
      en: "What is the maximum feedwater salinity (TDS) handled?",
    },
    a: {
      ar: "حسب القدرة المختارة، تتحمل المحطات القياسية من 1,200 جزء في المليون (في وحدة 3 م³/يوم) وحتى 11,000 جزء في المليون في المحطات الصناعية من 75 إلى 200 م³/يوم.",
      en: "Depending on model size, our standard RO plants handle feedwater TDS from 1,200 ppm (3 m³/day unit) up to 11,000 ppm in our 75–200 m³/day industrial systems.",
    },
  },
  {
    q: {
      ar: "هل توفرون أنظمة إزالة الحديد والمنجنيز والعسر؟",
      en: "Do you provide iron, manganese, and hardness removal systems?",
    },
    a: {
      ar: "نعم، نوفر وحدات إزالة العسر الكلي (Water Softeners) وأنظمة إزالة الحديد والمنجنيز بثلاث تقنيات (Birm، Green Sand، DMI) ويتم اختيار الوسيط المناسب بناءً على تحليل عينة المياه.",
      en: "Yes. We build automatic Water Softeners and Iron & Manganese removal systems using Birm, Green Sand, or DMI media selected based on your water test.",
    },
  },
  {
    q: {
      ar: "ما أنظمة التعقيم المتاحة بعد التحلية أو الفلترة؟",
      en: "Which water sterilization options do you offer?",
    },
    a: {
      ar: "نوفر ثلاثة أنظمة تعقيم رئيسية: حقن الكلور (Cl)، الأشعة فوق البنفسجية (UV) بدون كيماويات، ومولدات الأوزون (O₃)، ويُحدد الأنسب منها حسب استخدام المياه.",
      en: "We provide three disinfection technologies: chlorine dosing (Cl), chemical-free UV chambers, and industrial ozone (O₃) generators matched to your application.",
    },
  },
  {
    q: {
      ar: "هل تتوفر قطع الغيار الأصلية وخدمات الصيانة بعد التركيب؟",
      en: "Are spare parts and post-installation maintenance available?",
    },
    a: {
      ar: "نعم، نحتفظ بجميع قطع الغيار والمستهلكات (الطلمبات، الفيزل، الهدود، الميديا، الحقن، لمبات UV، والخراطيش)، ونوفر صيانة دورية وتدريب عملي ودعم فني 24 ساعة.",
      en: "Yes. We supply genuine spare parts (pumps, FRP vessels, valves, media, dosing pumps, UV lamps, and cartridges) along with scheduled maintenance, training, and 24/7 technical support.",
    },
  },
  {
    q: {
      ar: "كيف يمكنني طلب عرض سعر مناسب لمشروعي؟",
      en: "How can I request a quote for my project?",
    },
    a: {
      ar: "أرسل لنا نوع القطاع والقدرة المطلوبة وموقع المشروع (ونسبة الأملاح إن وجدت) عبر نموذج صفحة «اتصل بنا» أو مباشرة عبر واتساب، وسيقوم فريقنا الهندسي بإعداد العرض الفني المناسب.",
      en: "Share your sector, required capacity, location, and approximate salinity (if known) via the Contact page or WhatsApp, and our engineering team will prepare a tailored proposal.",
    },
  },
];

export const featuredProjectCards: readonly FeaturedProjectCard[] = [
  {
    id: "agri-500",
    image: "/images/hero-and-hegazy.jpg",
    tag: { ar: "زراعي وحيواني", en: "Agriculture" },
    title: { ar: "محطات تحلية للأراضي الزراعية", en: "Agricultural Desalination Plants" },
    location: { ar: "إسكندرية الصحراوي والفيوم", en: "Alexandria Desert Rd & Fayoum" },
    capacity: { ar: "500 م³/يوم", en: "500 m³/day" },
  },
  {
    id: "poultry-300",
    image: "/images/qena-poultry.jpg",
    tag: { ar: "دواجن", en: "Poultry" },
    title: { ar: "الينا جروب ودلتا جروب والوطنية", en: "Elina, Delta Group & Al-Watania" },
    location: { ar: "إسكندرية الصحراوي", en: "Alexandria Desert Road" },
    capacity: { ar: "200 – 300 م³/يوم", en: "200 – 300 m³/day" },
  },
  {
    id: "qena-250",
    image: "/images/banners/enterprise-plant-hero.jpg",
    tag: { ar: "صناعي وزراعي", en: "Industrial & Agri" },
    title: { ar: "محطة أستاذ محمد سعيد وأونست ريدي مكس", en: "Mohamed Saeed & Honest Ready Mix" },
    location: { ar: "قنا والشيخ زويد - العريش", en: "Qena & Sheikh Zuweid" },
    capacity: { ar: "240 – 250 م³/يوم", en: "240 – 250 m³/day" },
  },
];

// All 70 projects transcribed directly from Catalog Pages 26, 27, 28
export const projectsList: readonly ProjectRecord[] = [
  { id: 1, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "سوهاج - جرجا", locationEn: "Sohag - Girga", region: "سوهاج", regionEn: "Sohag", sectorKey: "charity" },
  { id: 2, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "الشرقية - بلبيس", locationEn: "Sharqia - Belbeis", region: "الشرقية", regionEn: "Sharqia", sectorKey: "charity" },
  { id: 3, client: "محطة تحلية مياه", clientEn: "Desalination Plant", capacity: "10 م³/يوم", capacityEn: "10 m³/day", location: "الشرقية - القصاصين", locationEn: "Sharqia - Qassasin", region: "الشرقية", regionEn: "Sharqia", sectorKey: "charity" },
  { id: 4, client: "مزرعة دواجن", clientEn: "Poultry Farm", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "إسماعيلية الصحراوي ك 90", locationEn: "Ismailia Desert Rd KM 90", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "poultry" },
  { id: 5, client: "أراضي زراعية", clientEn: "Agricultural Land", capacity: "500 م³/يوم", capacityEn: "500 m³/day", location: "إسكندرية الصحراوي", locationEn: "Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "agriculture" },
  { id: 6, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "القليوبية - شبوك", locationEn: "Qalyubia - Shabouk", region: "القليوبية", regionEn: "Qalyubia", sectorKey: "charity" },
  { id: 7, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "كفر الشيخ - الحامول", locationEn: "Kafr El-Sheikh - Al-Hamoul", region: "كفر الشيخ", regionEn: "Kafr El-Sheikh", sectorKey: "charity" },
  { id: 8, client: "مزرعة دواجن", clientEn: "Poultry Farm", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "الجيزة - أبو غالب", locationEn: "Giza - Abu Ghalib", region: "الجيزة", regionEn: "Giza", sectorKey: "poultry" },
  { id: 9, client: "محطة تحلية مياه", clientEn: "Desalination Plant", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "كفر الشيخ - مركز الحامول", locationEn: "Kafr El-Sheikh - Al-Hamoul", region: "كفر الشيخ", regionEn: "Kafr El-Sheikh", sectorKey: "charity" },
  { id: 10, client: "شركة مزارع كينج فريش", clientEn: "King Fresh Farms", capacity: "75 م³/يوم", capacityEn: "75 m³/day", location: "البحيرة - وادي النطرون", locationEn: "Beheira - Wadi El-Natrun", region: "البحيرة ووادي النطرون", regionEn: "Beheira & Wadi El-Natrun", sectorKey: "agriculture" },
  { id: 11, client: "الوادي جروب", clientEn: "Al-Wadi Group", capacity: "100 م³/يوم", capacityEn: "100 m³/day", location: "الشيخ زايد", locationEn: "Sheikh Zayed", region: "الجيزة وأكتوبر", regionEn: "Giza & 6th October", sectorKey: "poultry" },
  { id: 12, client: "محطة تحلية مياه", clientEn: "Desalination Plant", capacity: "75 م³/يوم", capacityEn: "75 m³/day", location: "إسماعيلية - سرابيوم", locationEn: "Ismailia - Serapeum", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "agriculture" },
  { id: 13, client: "شركة أكوا بول", clientEn: "Aqua Pool Company", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "سيناء - دهب", locationEn: "Sinai - Dahab", region: "سيناء", regionEn: "Sinai", sectorKey: "medical" },
  { id: 14, client: "مزارع السعيد (مزرعة دواجن)", clientEn: "Al-Saeed Poultry Farms", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "إسماعيلية الصحراوي", locationEn: "Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "poultry" },
  { id: 15, client: "محطة مياه شرب", clientEn: "Drinking Water Plant", capacity: "15 م³/يوم", capacityEn: "15 m³/day", location: "إسماعيلية - سرابيوم", locationEn: "Ismailia - Serapeum", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "charity" },
  { id: 16, client: "مزارع دواجن", clientEn: "Poultry Farms", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "وادي النطرون", locationEn: "Wadi El-Natrun", region: "البحيرة ووادي النطرون", regionEn: "Beheira & Wadi El-Natrun", sectorKey: "poultry" },
  { id: 17, client: "مزارع محمد فتحي", clientEn: "Mohamed Fathy Farms", capacity: "24 م³/يوم", capacityEn: "24 m³/day", location: "إسماعيلية - سرابيوم", locationEn: "Ismailia - Serapeum", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "agriculture" },
  { id: 18, client: "مزرعة دواجن", clientEn: "Poultry Farm", capacity: "100 م³/يوم", capacityEn: "100 m³/day", location: "المنيا - الصحراوي", locationEn: "Minya Desert Rd", region: "المنيا", regionEn: "Minya", sectorKey: "poultry" },
  { id: 19, client: "مزرعة دواجن", clientEn: "Poultry Farm", capacity: "100 م³/يوم", capacityEn: "100 m³/day", location: "غرب المنيا - أبو قرقاص", locationEn: "West Minya - Abu Qurqas", region: "المنيا", regionEn: "Minya", sectorKey: "poultry" },
  { id: 20, client: "بنيان للاستثمار العقاري", clientEn: "Bunyan Real Estate Investment", capacity: "75 م³/يوم", capacityEn: "75 m³/day", location: "المنصورة - حي الجامعة", locationEn: "Mansoura - University District", region: "الدقهلية", regionEn: "Dakahlia", sectorKey: "medical" },
  { id: 21, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "القليوبية - كفر الشهاوي", locationEn: "Qalyubia - Kafr El-Shahawi", region: "القليوبية", regionEn: "Qalyubia", sectorKey: "charity" },
  { id: 22, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "سوهاج - جرجا", locationEn: "Sohag - Girga", region: "سوهاج", regionEn: "Sohag", sectorKey: "charity" },
  { id: 23, client: "مزارع الاتحاد دواجن", clientEn: "Al-Etihad Poultry Farms", capacity: "100 م³/يوم", capacityEn: "100 m³/day", location: "إسماعيلية الصحراوي", locationEn: "Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "poultry" },
  { id: 24, client: "مزرعة دواجن", clientEn: "Poultry Farm", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "إسماعيلية الصحراوي", locationEn: "Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "poultry" },
  { id: 25, client: "مزارع اللواء حسين دواجن", clientEn: "Gen. Hussein Poultry Farms", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "إسماعيلية الصحراوي", locationEn: "Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "poultry" },
  { id: 26, client: "مصنع DAS للمحفزات", clientEn: "DAS Catalysts Factory", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "القليوبية - العبور", locationEn: "Qalyubia - Obour", region: "القليوبية", regionEn: "Qalyubia", sectorKey: "industrial" },
  { id: 27, client: "شركة كراون للدواجن والأعلاف", clientEn: "Crown Poultry & Feed Co.", capacity: "150 م³/يوم", capacityEn: "150 m³/day", location: "البحيرة - وادي النطرون", locationEn: "Beheira - Wadi El-Natrun", region: "البحيرة ووادي النطرون", regionEn: "Beheira & Wadi El-Natrun", sectorKey: "poultry" },
  { id: 28, client: "شرب فيلا", clientEn: "Villa Drinking Water", capacity: "فلتريشن 5 م³/يوم", capacityEn: "Filtration 5 m³/day", location: "الجيزة - مركز أوسيم", locationEn: "Giza - Osim", region: "الجيزة", regionEn: "Giza", sectorKey: "charity" },
  { id: 29, client: "جمعية أمون", clientEn: "Amon Association", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "إسماعيلية الصحراوي", locationEn: "Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "charity" },
  { id: 30, client: "جمعية أمون", clientEn: "Amon Association", capacity: "20 م³/يوم", capacityEn: "20 m³/day", location: "إسماعيلية الصحراوي", locationEn: "Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "charity" },
  { id: 31, client: "مزارع الاتحاد دواجن", clientEn: "Al-Etihad Poultry Farms", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "إسماعيلية الصحراوي", locationEn: "Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "poultry" },
  { id: 32, client: "محطة مياه شرب", clientEn: "Drinking Water Plant", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "المنصورة - الدقهلية", locationEn: "Mansoura - Dakahlia", region: "الدقهلية", regionEn: "Dakahlia", sectorKey: "charity" },
  { id: 33, client: "شركة البداية فارم للزراعة واستصلاح الأراضي", clientEn: "Al-Bedaya Farm Agriculture", capacity: "5 م³/ساعة فلتريشن", capacityEn: "Filtration 5 m³/h", location: "القليوبية - العبور", locationEn: "Qalyubia - Obour", region: "القليوبية", regionEn: "Qalyubia", sectorKey: "agriculture" },
  { id: 34, client: "مصنع النجوم للأعلاف", clientEn: "Al-Nojoum Feed Factory", capacity: "5 م³/ساعة سوفتنر", capacityEn: "Softener 5 m³/h", location: "المنصورة - تنقطة", locationEn: "Mansoura - Tanah", region: "الدقهلية", regionEn: "Dakahlia", sectorKey: "industrial" },
  { id: 35, client: "مجمع عيادات", clientEn: "Medical Clinics Complex", capacity: "5 م³/يوم ميكسد بيد", capacityEn: "Mixed Bed 5 m³/day", location: "المنصورة - السنبلاوين", locationEn: "Mansoura - Sinbillawin", region: "الدقهلية", regionEn: "Dakahlia", sectorKey: "medical" },
  { id: 36, client: "الكمار جروب للاستثمار الزراعي", clientEn: "Al-Kamar Group Agri Investment", capacity: "100 م³/يوم", capacityEn: "100 m³/day", location: "المنيا - ملق الحجر", locationEn: "Minya", region: "المنيا", regionEn: "Minya", sectorKey: "agriculture" },
  { id: 37, client: "أكوا زمزم", clientEn: "Aqua Zamzam", capacity: "10 م³/يوم", capacityEn: "10 m³/day", location: "الهرم", locationEn: "Haram, Giza", region: "الجيزة", regionEn: "Giza", sectorKey: "charity" },
  { id: 38, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "سوهاج - جرجا", locationEn: "Sohag - Girga", region: "سوهاج", regionEn: "Sohag", sectorKey: "charity" },
  { id: 39, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "سوهاج - جرجا", locationEn: "Sohag - Girga", region: "سوهاج", regionEn: "Sohag", sectorKey: "charity" },
  { id: 40, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "القليوبية - مركز طوخ", locationEn: "Qalyubia - Toukh", region: "القليوبية", regionEn: "Qalyubia", sectorKey: "charity" },
  { id: 41, client: "مشروع خيري", clientEn: "Charity Project", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "القليوبية", locationEn: "Qalyubia", region: "القليوبية", regionEn: "Qalyubia", sectorKey: "charity" },
  { id: 42, client: "مصنع الفيومي للعصائر", clientEn: "Al-Fayoumi Juice Factory", capacity: "10 م³/يوم", capacityEn: "10 m³/day", location: "أبو رواش", locationEn: "Abu Rawash", region: "الجيزة وأكتوبر", regionEn: "Giza & 6th October", sectorKey: "industrial" },
  { id: 43, client: "الدقهلية للدواجن", clientEn: "Dakahlia Poultry", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "إسكندرية الصحراوي", locationEn: "Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "poultry" },
  { id: 44, client: "المرشدي للدواجن", clientEn: "Al-Morshedy Poultry", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "وادي النطرون", locationEn: "Wadi El-Natrun", region: "البحيرة ووادي النطرون", regionEn: "Beheira & Wadi El-Natrun", sectorKey: "poultry" },
  { id: 45, client: "العالمية للأعلاف", clientEn: "International Feed Co.", capacity: "24 م³/يوم", capacityEn: "24 m³/day", location: "طريق مصر إسكندرية الصحراوي", locationEn: "Cairo-Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "industrial" },
  { id: 46, client: "طيبة للدواجن", clientEn: "Tiba Poultry", capacity: "100 م³/يوم", capacityEn: "100 m³/day", location: "إسكندرية الصحراوي", locationEn: "Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "poultry" },
  { id: 47, client: "الوطنية للدواجن", clientEn: "Al-Watania Poultry", capacity: "200 م³/يوم", capacityEn: "200 m³/day", location: "إسكندرية الصحراوي", locationEn: "Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "poultry" },
  { id: 48, client: "الينا جروب للدواجن", clientEn: "Elina Group Poultry", capacity: "300 م³/يوم فلتريشن", capacityEn: "Filtration 300 m³/day", location: "إسكندرية الصحراوي", locationEn: "Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "poultry" },
  { id: 49, client: "دلتا جروب مصر للدواجن", clientEn: "Delta Group Egypt Poultry", capacity: "240 م³/يوم", capacityEn: "240 m³/day", location: "إسكندرية الصحراوي", locationEn: "Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "poultry" },
  { id: 50, client: "كايرو 3A", clientEn: "Cairo 3A", capacity: "200 م³/يوم", capacityEn: "200 m³/day", location: "إسكندرية الصحراوي", locationEn: "Alexandria Desert Rd", region: "إسكندرية الصحراوي", regionEn: "Alexandria Desert Rd", sectorKey: "poultry" },
  { id: 51, client: "الخليجية للعطور ومستحضرات التجميل", clientEn: "Al-Khaleejia Perfumes & Cosmetics", capacity: "24 م³/يوم ميكسد بيد", capacityEn: "Mixed Bed 24 m³/day", location: "البحيرة - دمنهور", locationEn: "Beheira - Damanhour", region: "البحيرة ووادي النطرون", regionEn: "Beheira & Wadi El-Natrun", sectorKey: "industrial" },
  { id: 52, client: "مصنع فوردريم للمطهرات", clientEn: "Fordream Disinfectants Factory", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "الغربية", locationEn: "Gharbia", region: "الغربية", regionEn: "Gharbia", sectorKey: "industrial" },
  { id: 53, client: "مصنع Frida", clientEn: "Frida Factory", capacity: "75 م³/يوم", capacityEn: "75 m³/day", location: "6 أكتوبر", locationEn: "6th of October", region: "الجيزة وأكتوبر", regionEn: "Giza & 6th October", sectorKey: "industrial" },
  { id: 54, client: "شركة السعيد للإنتاج الحيواني", clientEn: "Al-Saeed Livestock Co.", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "طريق مصر إسماعيلية الصحراوي", locationEn: "Cairo-Ismailia Desert Rd", region: "الإسماعيلية", regionEn: "Ismailia", sectorKey: "agriculture" },
  { id: 55, client: "الوادي جروب", clientEn: "Al-Wadi Group", capacity: "10 م³/يوم", capacityEn: "10 m³/day", location: "الشيخ زايد", locationEn: "Sheikh Zayed", region: "الجيزة وأكتوبر", regionEn: "Giza & 6th October", sectorKey: "poultry" },
  { id: 56, client: "كرييشن للتوريدات العمومية", clientEn: "Creation General Supplies", capacity: "20 م³/يوم", capacityEn: "20 m³/day", location: "القاهرة", locationEn: "Cairo", region: "القاهرة", regionEn: "Cairo", sectorKey: "industrial" },
  { id: 57, client: "أونست ريدي مكس", clientEn: "Honest Ready Mix", capacity: "240 م³/يوم", capacityEn: "240 m³/day", location: "الشيخ زويد - العريش", locationEn: "Sheikh Zuweid - Arish", region: "سيناء", regionEn: "Sinai", sectorKey: "industrial" },
  { id: 58, client: "مصنع جريل للعصائر", clientEn: "Grill Juice Factory", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "العاشر من رمضان", locationEn: "10th of Ramadan", region: "الشرقية", regionEn: "Sharqia", sectorKey: "industrial" },
  { id: 59, client: "مصنع مياه معدنية", clientEn: "Mineral Water Bottling Plant", capacity: "10 م³/يوم", capacityEn: "10 m³/day", location: "الشرقية", locationEn: "Sharqia", region: "الشرقية", regionEn: "Sharqia", sectorKey: "industrial" },
  { id: 60, client: "مصنع مستحضرات طبية", clientEn: "Medical Supplies Factory", capacity: "25 م³/يوم", capacityEn: "25 m³/day", location: "الشرقية", locationEn: "Sharqia", region: "الشرقية", regionEn: "Sharqia", sectorKey: "medical" },
  { id: 61, client: "المصري ميديكال للصناعات الكيميائية", clientEn: "Al-Masry Medical Chemical Ind.", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "جسر السويس", locationEn: "Gesr El-Suez, Cairo", region: "القاهرة", regionEn: "Cairo", sectorKey: "medical" },
  { id: 62, client: "مصنع جولد للأغذية", clientEn: "Gold Food Factory", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "مسطرد", locationEn: "Mostorod", region: "القليوبية", regionEn: "Qalyubia", sectorKey: "industrial" },
  { id: 63, client: "مصنع هايجينز", clientEn: "Hygienes Factory", capacity: "5 م³/يوم", capacityEn: "5 m³/day", location: "6 أكتوبر", locationEn: "6th of October", region: "الجيزة وأكتوبر", regionEn: "Giza & 6th October", sectorKey: "industrial" },
  { id: 64, client: "مجموعة الطوخي للدواجن", clientEn: "El-Toukhy Poultry Group", capacity: "100 م³/يوم", capacityEn: "100 m³/day", location: "الصالحية الجديدة", locationEn: "New Salhia", region: "الشرقية", regionEn: "Sharqia", sectorKey: "poultry" },
  { id: 65, client: "مزارع عبده فوزي", clientEn: "Abdo Fawzy Farms", capacity: "500 م³/يوم", capacityEn: "500 m³/day", location: "الفيوم", locationEn: "Fayoum", region: "الفيوم", regionEn: "Fayoum", sectorKey: "agriculture" },
  { id: 66, client: "شركة مطاحن القمح الذهبي", clientEn: "Golden Wheat Mills", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "6 أكتوبر", locationEn: "6th of October", region: "الجيزة وأكتوبر", regionEn: "Giza & 6th October", sectorKey: "industrial" },
  { id: 67, client: "شركة السلام للمقاولات والتوريدات العمومية", clientEn: "Al-Salam Contracting & Supplies", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "القاهرة", locationEn: "Cairo", region: "القاهرة", regionEn: "Cairo", sectorKey: "industrial" },
  { id: 68, client: "شركة وادي الخير للدواجن", clientEn: "Wadi El-Khair Poultry", capacity: "50 م³/يوم", capacityEn: "50 m³/day", location: "الفيوم", locationEn: "Fayoum", region: "الفيوم", regionEn: "Fayoum", sectorKey: "poultry" },
  { id: 69, client: "محطة أستاذ محمد سعيد", clientEn: "Mr. Mohamed Saeed Station", capacity: "250 م³/يوم", capacityEn: "250 m³/day", location: "قنا", locationEn: "Qena", region: "قنا", regionEn: "Qena", sectorKey: "agriculture" },
  { id: 70, client: "محطة أستاذ مصطفى", clientEn: "Mr. Mostafa Station", capacity: "25 م³/يوم", capacityEn: "25 m³/day", location: "قنا", locationEn: "Qena", region: "قنا", regionEn: "Qena", sectorKey: "agriculture" },
];

export function buildWhatsappUrl(message: string): string {
  const num = companyInfo.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
