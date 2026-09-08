import React, { useState } from "react";
import {
  Sparkles,
  Camera,
  Palette,
  Eye,
  EyeOff,
  ShoppingBag,
  Layers,
  UserPlus,
  CheckCircle2,
  Sliders,
  Maximize2,
  ChevronRight,
  RefreshCw,
  Tag,
  Check,
  Wand2
} from "lucide-react";
import { AIToolService } from "../types";

interface ServicesSectionProps {
  language: "en" | "fr" | "ar";
  theme?: "dark" | "light";
  onNavigate?: (section: string) => void;
}

export default function ServicesSection({ language, theme = "dark", onNavigate }: ServicesSectionProps) {
  const isLight = theme === "light";
  const [activeToolId, setActiveToolId] = useState<string>("generate_model");
  const [viewMode, setViewMode] = useState<"interactive" | "grid">("interactive");
  
  // Interactive mini-states for live simulator widgets
  const [selectedPose, setSelectedPose] = useState<number>(0);
  const [selectedHarmonies, setSelectedHarmonies] = useState<string>("complementary");
  const [tryOnLayer, setTryOnLayer] = useState<"rendered" | "mesh" | "lighting">("rendered");
  const [selectedOccasion, setSelectedOccasion] = useState<number>(0);

  // Avatar Synthesis Simulator State
  const [avatarEyeColor, setAvatarEyeColor] = useState<number>(0);
  const [avatarHairColor, setAvatarHairColor] = useState<number>(0);
  const [avatarSkinTone, setAvatarSkinTone] = useState<number>(1);
  const [avatarHandPose, setAvatarHandPose] = useState<number>(0);

  // Toggle state for interactive simulator overlay inside photo (default collapsed for unobstructed image)
  const [showLiveExample, setShowLiveExample] = useState<boolean>(false);

  const isRtl = language === "ar";

  const t = {
    en: {
      watermark: "SERVICES",
      eyebrow: "Maison Styling Services",
      title: "Our Fashion & Styling Services",
      desc: "Explore seven interactive AI tools designed to generate custom hyper-realistic models from scratch, try on clothes, find flattering colors, match poses, and discover complete outfits.",
      interactiveTab: "Interactive Preview",
      gridTab: "All 7 Services",
      capabilitiesHeading: "Key Benefits & How It Works",
      nextToolLabel: "Next Service",
    },
    fr: {
      watermark: "SERVICES",
      eyebrow: "Services de Stylisme",
      title: "Nos Services de Mode & Stylisme",
      desc: "Découvrez sept outils conçus pour générer des mannequins hyper-réalistes sur mesure, essayer des tenues, harmoniser les couleurs, reproduire des poses et composer des looks parfaits.",
      interactiveTab: "Aperçu Interactif",
      gridTab: "Les 7 Services",
      capabilitiesHeading: "Avantages Clés & Fonctionnement",
      nextToolLabel: "Service Suivant",
    },
    ar: {
      watermark: "خدماتنا",
      eyebrow: "خدمات التنسيق والأزياء",
      title: "خدمات الأزياء والتنسيق الذكي",
      desc: "اكتشفي سبع أدوات ذكية لتوليد عارضات أزياء فائقة الواقعية من الصفر، قياس الملابس افتراضياً، اختيار الألوان المتناسقة، تجربة الوضعيات، واستكمال إطلالتك بأناقة.",
      interactiveTab: "المعاينة التفاعلية",
      gridTab: "كافة الخدمات الـ 7",
      capabilitiesHeading: "المزايا وطريقة الاستخدام",
      nextToolLabel: "الخدمة التالية",
    },
  }[language];

  const tools: (AIToolService & {
    icon: React.ReactNode;
    subtitle: string;
    simpleTag: string;
  })[] = [
    {
      id: "shop_the_look",
      number: "01",
      title: language === "ar" ? "تسوق الإطلالة" : language === "fr" ? "Shop the Look" : "Shop the Look",
      tagline: language === "ar" ? "قطع حقيقية من ماركات معتمدة" : language === "fr" ? "Vrais articles de marques partenaires" : "Real Items from Verified Brands",
      subtitle: language === "ar" ? "شراء مباشر وفوري" : language === "fr" ? "Achat direct en boutique" : "Direct Boutique Shopping",
      badge: "AUTHENTIC BRANDS",
      simpleTag: language === "ar" ? "متوفر للشراء" : language === "fr" ? "En stock" : "In-Stock Items",
      description:
        language === "ar"
          ? "تصفحي قطع الملابس المعروضة في الإطلالة واشتريها مباشرة من الماركات الشريكة، بأسعار واضحة ومقاسات متوفرة دون أي تعقيد."
          : language === "fr"
          ? "Découvrez les vêtements réels qui composent chaque look et commandez-les directement auprès des marques partenaires, avec prix et tailles en temps réel."
          : "Discover the real clothing items behind each outfit. Every piece is sourced from verified partner brands with live pricing, available sizes, and one-click purchase links.",
      imageSrc: "/shop%20the%20look.jpg",
      features: [
        language === "ar" ? "أسعار واضحة بالدينار واليورو والدولار" : language === "fr" ? "Prix clairs (TND, EUR, USD)" : "Transparent pricing in TND, EUR, and USD",
        language === "ar" ? "التحقق المباشر من توفر المقاس والمخزون" : language === "fr" ? "Vérification directe des tailles disponibles" : "Instant verification of sizes and stock in store",
        language === "ar" ? "رابط شراء مباشر للقطعة الأصلية" : language === "fr" ? "Lien direct vers la boutique de la marque" : "Direct links to buy the authentic items from the brand",
      ],
      icon: <ShoppingBag className="w-5 h-5 text-champagne" />,
    },
    {
      id: "virtual_tryon",
      number: "02",
      title: language === "ar" ? "القياس الافتراضي" : language === "fr" ? "Virtual Try-On" : "Virtual Try-On",
      tagline: language === "ar" ? "جربي الملابس على صورتك" : language === "fr" ? "Essayez vos vêtements en photo" : "Try Outfits on Your Photo",
      subtitle: language === "ar" ? "معاينة المظهر والانسيابية" : language === "fr" ? "Aperçu réaliste et naturel" : "Lifelike Fitting Preview",
      badge: "VIRTUAL FITTING",
      simpleTag: language === "ar" ? "تجربة واقعية" : language === "fr" ? "Rendu naturel" : "Natural Drape",
      description:
        language === "ar"
          ? "شاهدي كيف يبدو الفستان أو البدلة على صورتك الشخصية أو عارضة رقمية قبل الشراء، مع انسيابية طبيعية للأقمشة مثل الحرير والصوف والجلد."
          : language === "fr"
          ? "Visualisez comment une robe, un costume ou un manteau tombe sur votre silhouette avant d'acheter, avec un rendu naturel des matières (soie, laine, cuir)."
          : "See how any garment looks and fits on your personal photo or digital model before purchasing, with realistic fabric drape, movement, and flattering proportions.",
      imageSrc: "/virtual%20try%20on.jpg",
      features: [
        language === "ar" ? "انسيابية واقعية للأقمشة المختلفة" : language === "fr" ? "Tombé fluide et réaliste des tissus" : "Realistic fall and drape for silk, cotton, wool, and leather",
        language === "ar" ? "ملاءمة دقيقة لشكل وقوام الجسم" : language === "fr" ? "Adapté à votre morphologie personnelle" : "Naturally adjusts to your personal body shape and height",
        language === "ar" ? "معاينة سريعة دون الحاجة لغرفة قياس" : language === "fr" ? "Essayage simple sans cabine physique" : "Quick virtual fitting without leaving home",
      ],
      icon: <Layers className="w-5 h-5 text-champagne" />,
    },
    {
      id: "generate_model",
      number: "03",
      title: language === "ar" ? "توليد عارض أزياء" : language === "fr" ? "Generate Model (Avatar IA)" : "Generate Model",
      tagline:
        language === "ar"
          ? "توليد عارضة أزياء فائقة الواقعية من الصفر بدقة متناهية"
          : language === "fr"
          ? "Création de mannequins IA hyper-réalistes sur mesure"
          : "Hyper-Realistic Custom AI Models from Scratch",
      subtitle:
        language === "ar"
          ? "تخصيص كامل للعيون، الشعر، البشرة والأيدي"
          : language === "fr"
          ? "Yeux, cheveux, teint & anatomie des mains"
          : "Anatomical & Hand Precision",
      badge: "AVATAR SYNTHESIS",
      simpleTag: language === "ar" ? "عارض مخصص" : language === "fr" ? "Modèle sur mesure" : "Custom Avatar",
      description:
        language === "ar"
          ? "صممي عارضة أزياء رقمية مخصصة بالكامل بدقة فائقة الواقعية: حددي لون العيون والرموش، درجة ونعومة ولمعان الشعر، نضارة ولون البشرة ومسامها، وصولاً لأدق تفاصيل مفاصل وحركات اليدين."
          : language === "fr"
          ? "Générez un mannequin virtuel ultra-réaliste à partir de zéro : personnalisez la couleur des yeux, la texture des cheveux, le grain de peau et jusqu'à l'anatomie exacte des mains et des doigts."
          : "Generate hyper-realistic bespoke AI fashion models from scratch. Fine-tune every anatomical nuance with couture fidelity: eye pigmentation, hair texture and flow, natural skin undertones, and lifelike hand articulation.",
      imageSrc: "/Model%20generator.jpg",
      features: [
        language === "ar" ? "تخصيص لون العيون، بريق القزحية، والرموش" : language === "fr" ? "Nuances d'yeux, éclat de l'iris et volume des cils" : "Custom eye colors, iris light reflections, and lash volume",
        language === "ar" ? "ألوان وتموجات شعر واقعية بانسيابية ناعمة" : language === "fr" ? "Textures, reflets et mouvements capillaires naturels" : "Lifelike hair colors, strands, highlights, and volume",
        language === "ar" ? "درجات بشرة واقعية مع مسام ونضارة طبيعية" : language === "fr" ? "Carnations et micro-textures de peau ultra-réalistes" : "Realistic skin undertones, natural lighting, and micro-pores",
        language === "ar" ? "أيدي طبيعية وأصابع متناسقة بدون أي تشوهات" : language === "fr" ? "Mains et articulations des doigts rendues avec une anatomie parfaite" : "Anatomically flawless hands, fingernails, and pose gestures",
      ],
      icon: <UserPlus className="w-5 h-5 text-champagne" />,
    },
    {
      id: "ai_stylist",
      number: "04",
      title: language === "ar" ? "المنسق الشخصي" : language === "fr" ? "AI Stylist" : "AI Stylist",
      tagline: language === "ar" ? "تنسيق كامل لمناسبتك" : language === "fr" ? "Tenues adaptées à vos sorties" : "Curated Outfits for Any Event",
      subtitle: language === "ar" ? "نصائح أزياء مخصصة" : language === "fr" ? "Conseils de style personnalisés" : "Personal Outfit Guidance",
      badge: "PERSONAL STYLIST",
      simpleTag: language === "ar" ? "لكل المناسبات" : language === "fr" ? "Sur mesure" : "Event Ready",
      description:
        language === "ar"
          ? "حددي مناسبتك (سهرة، عشاء عمل، عطلة نهاية الأسبوع)، وسيقوم المنسق باقتراح إطلالة متناسقة من الرأس إلى القدمين تناسب ذوقك وشخصيتك."
          : language === "fr"
          ? "Indiquez votre événement (soirée, mariage, travail, week-end) et recevez une proposition de tenue élégante et complète, pensée pour vous."
          : "Tell us where you are going (gala, dinner, wedding, work, or casual weekend), and receive a fully coordinated head-to-toe outfit tailored to your personal taste.",
      imageSrc: "/ai%20stylist.jpg",
      features: [
        language === "ar" ? "اقتراحات مخصصة لنوع المناسبة ووقتها" : language === "fr" ? "Idées adaptées au dress code et à l'événement" : "Outfit ideas matched to the dress code and setting",
        language === "ar" ? "تنسيق متوازن بين الملابس والأحذية والإكسسوارات" : language === "fr" ? "Coordination harmonieuse des pièces et accessoires" : "Balanced combination of clothes, shoes, and accessories",
        language === "ar" ? "نصائح أزياء بسيطة وسهلة التطبيق" : language === "fr" ? "Astuces de style faciles à suivre" : "Helpful, easy-to-follow style tips for everyday elegance",
      ],
      icon: <Sparkles className="w-5 h-5 text-champagne" />,
    },
    {
      id: "mimic_pose",
      number: "05",
      title: language === "ar" ? "محاكاة الوضعيات" : language === "fr" ? "Mimic Pose" : "Mimic Pose",
      tagline: language === "ar" ? "تغيير وضعية ووقفة العارضة" : language === "fr" ? "Adaptez la pose et l'attitude" : "Match Any Model Stance",
      subtitle: language === "ar" ? "معاينة الحركة والزوايا" : language === "fr" ? "Mouvement & différentes postures" : "Natural Pose Adaptation",
      badge: "POSE ADAPTATION",
      simpleTag: language === "ar" ? "وضعيات متعددة" : language === "fr" ? "Poses dynamiques" : "Multiple Stances",
      description:
        language === "ar"
          ? "اختاري أو ارفعي أي وضعية مفضلة لديكِ، لتقوم العارضة بارتداء زيكِ المفضل مع مطابقة الوقفة بدقة، مما يتيح لكِ رؤية كيف يتحرك القماش في مختلف الزوايا."
          : language === "fr"
          ? "Sélectionnez ou envoyez une photo de pose : la tenue s'adapte immédiatement à cette posture pour voir comment le vêtement bouge et vit."
          : "Choose or upload any pose you like. The model will present your outfit matching that exact posture so you can preview how the fabric flows in movement.",
      imageSrc: "/mimk%20pose.jpg",
      features: [
        language === "ar" ? "وضعيات منصات العرض والتصوير الاحترافي" : language === "fr" ? "Poses éditoriales et démarche défilé" : "Runway strides, seated poses, and casual stances",
        language === "ar" ? "تكييف طيات الملابس وثناياها مع حركة الجسم" : language === "fr" ? "Ajustement naturel des plis avec le mouvement" : "Fabric adjusts naturally to body movement and angles",
        language === "ar" ? "رؤية الإطلالة من زوايا تصوير متنوعة" : language === "fr" ? "Vision complète sous différents angles" : "Clear view of the outfit from dynamic angles",
      ],
      icon: <Camera className="w-5 h-5 text-champagne" />,
    },
    {
      id: "color_harmony",
      number: "06",
      title: language === "ar" ? "التناغم اللوني" : language === "fr" ? "Color Harmony" : "Color Harmony",
      tagline: language === "ar" ? "لوحات ألوان متناسقة ومشرقة" : language === "fr" ? "Palettes de couleurs flatteuses" : "Flattering Color Palettes",
      subtitle: language === "ar" ? "تناسق الألوان مع البشرة" : language === "fr" ? "Teintes adaptées à votre teint" : "Complementary Shade Matching",
      badge: "COLOR HARMONY",
      simpleTag: language === "ar" ? "تناسق لوني" : language === "fr" ? "Harmonie des tons" : "Balanced Shades",
      description:
        language === "ar"
          ? "اكتشفي الألوان والدرجات التي تبرز جمال بشرتكِ وتتناغم مع ملابسكِ، مع اقتراحات لتركيبات لونية هادئة أو جريئة حسب رغبتكِ."
          : language === "fr"
          ? "Trouvez les couleurs qui mettent le mieux en valeur votre teint et votre style, avec des associations de nuances équilibrées et élégantes."
          : "Discover the best shades and color pairings that complement your skin tone and personal style, creating balanced palettes for day or evening wear.",
      imageSrc: "/color%20harmony.jpg",
      features: [
        language === "ar" ? "ألوان تبرز نضارة وإشراقة البشرة" : language === "fr" ? "Sélection de teintes adaptées à votre carnation" : "Shades curated to enhance your natural skin tone",
        language === "ar" ? "مجموعات لونية متناسقة للنهار والسهرة" : language === "fr" ? "Accords équilibrés pour le jour et le soir" : "Harmonious color combinations for casual and formal wear",
        language === "ar" ? "اقتراح ألوان مكملة للحقائب والأحذية" : language === "fr" ? "Suggestions de touches de couleur et accessoires" : "Smart accent colors for bags, scarves, and accessories",
      ],
      icon: <Palette className="w-5 h-5 text-champagne" />,
    },
    {
      id: "complete_look",
      number: "07",
      title: language === "ar" ? "استكمال الإطلالة" : language === "fr" ? "Complete My Look" : "Complete My Look",
      tagline: language === "ar" ? "إضافة اللمسات والإكسسوارات الناقصة" : language === "fr" ? "Ajoutez les pièces manquantes" : "Smart Finishing Touches",
      subtitle: language === "ar" ? "إطلالة متكاملة بدون حيرة" : language === "fr" ? "Ensemble harmonieux de A à Z" : "Finishing Accessories",
      badge: "OUTFIT COMPLETION",
      simpleTag: language === "ar" ? "تنسيق متكامل" : language === "fr" ? "Look complet" : "Complete Look",
      description:
        language === "ar"
          ? "لديكِ قطعة مفضلة في خزانتكِ؟ ارفعي صورتها لنقترح لكِ الحذاء، الحقيبة، المعطف أو الإكسسوار المثالي الذي يكمل الإطلالة بأناقة."
          : language === "fr"
          ? "Vous avez une pièce favorite ? Montrez-la et recevez des suggestions parfaites (chaussures, veste, sac) pour composer un look harmonieux."
          : "Have a favorite jacket or dress? Show it to us, and receive smart suggestions for matching shoes, bags, coats, and jewelry to complete your outfit with ease.",
      imageSrc: "/complete%20my%20look.jpg",
      features: [
        language === "ar" ? "اقتراح القطع المفقودة (معطف، حقيبة، مجوهرات)" : language === "fr" ? "Trouve la pièce idéale (manteau, sac, bijoux)" : "Finds the missing jacket, bag, shoes, or jewelry",
        language === "ar" ? "توافق تام مع أسلوب القطعة الأساسية" : language === "fr" ? "Cohérence parfaite avec votre vêtement de base" : "Ensures full harmony with your starting garment",
        language === "ar" ? "قطع حقيقية متوفرة في المتاجر المعتمدة" : language === "fr" ? "Articles réels disponibles en boutique" : "Connects directly to available boutique items",
      ],
      icon: <Eye className="w-5 h-5 text-champagne" />,
    },
  ];

  const currentTool = tools.find((t) => t.id === activeToolId) || tools[0];

  // Simulator Presets
  const eyePresets = [
    { name: "Emerald Hazel", hex: "#4E7D56", details: "Iris depth with subtle golden flecks" },
    { name: "Sapphire Blue", hex: "#2B5876", details: "Crystal clarity & rich lash line" },
    { name: "Warm Amber", hex: "#8C5E28", details: "Sunlit honey tones & limbal ring glow" },
    { name: "Smoked Obsidian", hex: "#1F1B24", details: "High-contrast espresso black" },
  ];

  const hairPresets = [
    { name: "Espresso Waves", color: "Deep Brunette", texture: "Silk sheen" },
    { name: "Platinum Silk", color: "Cool Blonde", texture: "Strand flow" },
    { name: "Sunlit Chestnut", color: "Warm Auburn", texture: "Natural volume" },
    { name: "Midnight Coils", color: "Jet Black", texture: "Sculpted coils" },
  ];

  const skinPresets = [
    { name: "Porcelain Fair", hex: "#F4DFC8", undertone: "Neutral rose & micro-pores" },
    { name: "Warm Olive", hex: "#D4A373", undertone: "Golden radiance & satin glow" },
    { name: "Rich Bronze", hex: "#A66A38", undertone: "Warm terra & soft highlight" },
    { name: "Deep Ebony", hex: "#4A3328", undertone: "Cool espresso & velvet depth" },
  ];

  const handPresets = [
    { name: "Couture Gesture", desc: "Delicate finger curvature & manicured nails" },
    { name: "Runway Rest", desc: "Natural relaxed gesture with realistic skin creases" },
    { name: "Editorial Touch", desc: "Graceful wrist angle & micro-texture on knuckles" },
  ];

  const posePresets = [
    { name: "Runway Walk", desc: "Walking pose" },
    { name: "Side Angle", desc: "45° view" },
    { name: "Casual Stance", desc: "Relaxed" },
    { name: "Frontal View", desc: "Straight on" },
  ];

  const occasionsPresets = [
    { title: "Gala Evening", dressCode: "Elegant / Evening", vibe: "Sophisticated" },
    { title: "Seaside Dinner", dressCode: "Resort Chic", vibe: "Effortless Silk" },
    { title: "City Daytime", dressCode: "Modern Casual", vibe: "Clean & Polished" },
    { title: "Business Meeting", dressCode: "Tailored Smart", vibe: "Structured" },
  ];

  const colorPalettes: Record<string, { name: string; hex: string }[]> = {
    complementary: [
      { name: "Warm Amber", hex: "#F7C224" },
      { name: "Soft Cyan", hex: "#38BDF8" },
      { name: "Terracotta", hex: "#D46845" },
      { name: "Ivory", hex: "#FAF8F5" },
    ],
    triadic: [
      { name: "Sky Blue", hex: "#8DB4DE" },
      { name: "Blush Rose", hex: "#DFA5A9" },
      { name: "Slate Gray", hex: "#75717C" },
      { name: "Charcoal", hex: "#1A1720" },
    ],
    monochrome: [
      { name: "Obsidian", hex: "#121214" },
      { name: "Smoked Silver", hex: "#636B78" },
      { name: "Warm Greige", hex: "#A89F91" },
      { name: "Soft Cream", hex: "#E8DDD1" },
    ],
  };

  const inventoryPieces = [
    { name: "Cropped Cashmere Hoodie", brand: "Atelier Carthage", price: "380 TND", status: "In Stock" },
    { name: "Tailored Pleated Jogger", brand: "Soleil Studios", price: "290 TND", status: "Available" },
    { name: "Minimalist Leather Sneakers", brand: "L'Étoile Footwear", price: "420 TND", status: "In Stock" },
  ];

  return (
    <section id="services" className={`py-24 px-4 sm:px-6 max-w-7xl mx-auto relative ${isRtl ? "rtl" : "ltr"}`}>
      <span className="section-watermark" aria-hidden="true">
        {t.watermark}
      </span>

      <div className="relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="eyebrow-center">{t.eyebrow}</span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight section-title"
            id="services-section-title"
          >
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed">
            {t.desc}
          </p>

          {/* View Mode Toggle: Interactive Preview vs 7 Services Grid */}
          <div className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10 mt-4">
            <button
              onClick={() => setViewMode("interactive")}
              className={`px-5 py-2 rounded-full text-xs font-semibold font-display tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                viewMode === "interactive"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{t.interactiveTab}</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`px-5 py-2 rounded-full text-xs font-semibold font-display tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                viewMode === "grid"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{t.gridTab}</span>
            </button>
          </div>
        </div>

        {/* ---------------- INTERACTIVE PREVIEW SHOWCASE ---------------- */}
        {viewMode === "interactive" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Tool Selection Tabs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {tools.map((tool) => {
                const isActive = tool.id === activeToolId;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveToolId(tool.id)}
                    className={`p-3.5 rounded-2xl text-left transition-all duration-200 border flex flex-col justify-between relative overflow-hidden group cursor-pointer ${
                      isActive
                        ? (isLight ? "bg-white border-neutral-900 shadow-md" : "bg-[#160d26] border-[#cba876] shadow-[0_4px_20px_rgba(203,168,118,0.12)]")
                        : (isLight ? "bg-black/[0.02] border-black/10 hover:bg-black/[0.04] hover:border-black/20" : "bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20")
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2.5">
                      <div
                        className={`p-2 rounded-xl border transition-colors ${
                          isActive
                            ? (isLight ? "bg-black/5 border-black/20 text-black" : "bg-[#cba876]/15 border-[#cba876]/40 text-[#f3dfa8]")
                            : (isLight ? "bg-black/5 border-black/10 text-neutral-600 group-hover:text-black" : "bg-white/5 border-white/10 text-white/60 group-hover:text-white")
                        }`}
                      >
                        {tool.icon}
                      </div>
                      <span className={`font-mono text-[11px] font-semibold ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                        {tool.number}
                      </span>
                    </div>
                    <div>
                      <h4
                        className={`text-xs sm:text-sm font-display font-semibold truncate ${
                          isActive 
                            ? (isLight ? "text-black font-bold" : "text-[#f3dfa8]") 
                            : (isLight ? "text-neutral-800 group-hover:text-black" : "text-white/80 group-hover:text-white")
                        }`}
                      >
                        {tool.title}
                      </h4>
                      <span className={`text-[10px] block truncate mt-0.5 ${isLight ? "text-neutral-600 font-medium" : "text-white/45"}`}>
                        {tool.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Workbench Container */}
            <div className="glass-card rounded-3xl border border-white/10 bg-[#0d0718] p-5 sm:p-7 lg:p-8 relative overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
                {/* Left Column: Visual Media & Live Interactive Simulator (6 cols - 1:1 Square) */}
                <div className="lg:col-span-6 flex flex-col items-center justify-center">
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 shadow-xl group max-w-[560px] mx-auto lg:max-w-none">
                    <img
                      src={currentTool.imageSrc}
                      alt={`${currentTool.title} preview`}
                      className="w-full h-full object-cover object-top sm:object-center transition-transform duration-700 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />

                    {/* Dark gradient overlay (subtle when clean, deeper when overlay open) */}
                    <div
                      className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                        showLiveExample
                          ? "bg-gradient-to-t from-black/95 via-black/35 to-transparent"
                          : "bg-gradient-to-t from-black/50 via-transparent to-transparent"
                      }`}
                    />


                    {/* Green Circled Area: Interactive Example Toggle & Dynamic Overlays */}
                    {!showLiveExample ? (
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 z-20">
                        <button
                          onClick={() => setShowLiveExample(true)}
                          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full backdrop-blur-md text-xs font-semibold shadow-md transition-all cursor-pointer group hover:scale-105 active:scale-95 ${
                            isLight
                              ? "bg-white hover:bg-neutral-100 text-black border border-black/20"
                              : "bg-black/85 hover:bg-black text-[#f3dfa8] hover:text-white border border-[#cba876]/60 hover:border-[#cba876]"
                          }`}
                          id="btn-preview-interactive-example"
                        >
                          <Sliders className={`w-3.5 h-3.5 ${isLight ? "text-black" : "text-[#cba876]"} group-hover:rotate-12 transition-transform`} />
                          <span>
                            {language === "ar"
                              ? "معاينة النموذج التفاعلي"
                              : language === "fr"
                              ? "Aperçu de l'Exemple"
                              : "Preview Example"}
                          </span>
                          <Sparkles className={`w-3 h-3 ${isLight ? "text-black" : "text-[#cba876]"} opacity-80`} />
                        </button>
                      </div>
                    ) : (
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 z-20 space-y-2 max-h-[75%] overflow-y-auto">
                        {/* Header bar with Close / Hide Button */}
                        <div className="flex items-center justify-between pb-1">
                          <button
                            onClick={() => setShowLiveExample(false)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/90 hover:bg-black text-white/80 hover:text-white border border-white/20 backdrop-blur-md text-[11px] font-medium transition-all cursor-pointer shadow-lg hover:border-white/40"
                            id="btn-hide-interactive-example"
                          >
                            <EyeOff className="w-3 h-3 text-white/70" />
                            <span>
                              {language === "ar"
                                ? "إخفاء المعاينة"
                                : language === "fr"
                                ? "Masquer l'Exemple"
                                : "Hide Example"}
                            </span>
                          </button>
                        </div>

                        {/* 0. Generate Model (Avatar Synthesis) Interactive Overlay */}
                        {activeToolId === "generate_model" && (
                          <div className="p-3.5 rounded-xl bg-black/90 backdrop-blur-md border border-[#cba876]/40 space-y-2.5 shadow-2xl">
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-1.5 text-[#f3dfa8] font-medium">
                                <Wand2 className="w-3.5 h-3.5" />
                                <span>Live Avatar Synthesis Parameters:</span>
                              </div>
                              <span className="text-white/50 text-[10px] font-mono">4K Anatomical Mesh</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              {/* Eyes */}
                              <div className="bg-white/5 border border-white/10 rounded-lg p-2 space-y-1">
                                <div className="flex justify-between text-[10px]">
                                  <span className="text-white/60 font-medium">1. Iris & Eye Color:</span>
                                  <span className="text-[#f3dfa8] font-semibold truncate">{eyePresets[avatarEyeColor].name}</span>
                                </div>
                                <div className="flex gap-1">
                                  {eyePresets.map((eye, idx) => (
                                    <button
                                      key={idx}
                                      onClick={() => setAvatarEyeColor(idx)}
                                      className={`flex-1 py-1 rounded flex items-center justify-center gap-1 text-[10px] cursor-pointer transition-all border ${
                                        avatarEyeColor === idx
                                          ? "bg-white/20 border-[#cba876] text-white font-bold"
                                          : "bg-white/5 border-transparent text-white/50 hover:bg-white/10 hover:text-white"
                                      }`}
                                      title={eye.details}
                                    >
                                      <span
                                        className="w-2.5 h-2.5 rounded-full border border-white/40 shadow-xs"
                                        style={{ backgroundColor: eye.hex }}
                                      />
                                      <span className="truncate">{eye.name.split(" ")[0]}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Hair */}
                              <div className="bg-white/5 border border-white/10 rounded-lg p-2 space-y-1">
                                <div className="flex justify-between text-[10px]">
                                  <span className="text-white/60 font-medium">2. Hair Tone & Texture:</span>
                                  <span className="text-[#f3dfa8] font-semibold truncate">{hairPresets[avatarHairColor].name}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-1">
                                  {hairPresets.map((hair, idx) => (
                                    <button
                                      key={idx}
                                      onClick={() => setAvatarHairColor(idx)}
                                      className={`py-0.5 px-1.5 rounded text-[10px] truncate cursor-pointer transition-all border ${
                                        avatarHairColor === idx
                                          ? "bg-white text-black font-semibold border-white"
                                          : "bg-white/5 border-transparent text-white/60 hover:bg-white/10"
                                      }`}
                                    >
                                      {hair.name}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Skin Tone */}
                              <div className="bg-white/5 border border-white/10 rounded-lg p-2 space-y-1">
                                <div className="flex justify-between text-[10px]">
                                  <span className="text-white/60 font-medium">3. Skin Undertone & Pores:</span>
                                  <span className="text-[#f3dfa8] font-semibold truncate">{skinPresets[avatarSkinTone].name}</span>
                                </div>
                                <div className="flex gap-1">
                                  {skinPresets.map((skin, idx) => (
                                    <button
                                      key={idx}
                                      onClick={() => setAvatarSkinTone(idx)}
                                      className={`flex-1 py-1 rounded flex items-center justify-center gap-1 text-[10px] cursor-pointer transition-all border ${
                                        avatarSkinTone === idx
                                          ? "bg-white/20 border-[#cba876] text-white font-bold"
                                          : "bg-white/5 border-transparent text-white/50 hover:bg-white/10 hover:text-white"
                                      }`}
                                      title={skin.undertone}
                                    >
                                      <span
                                        className="w-2.5 h-2.5 rounded-full border border-white/40 shadow-xs"
                                        style={{ backgroundColor: skin.hex }}
                                      />
                                      <span className="truncate">{skin.name.split(" ")[0]}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Hand Details */}
                              <div className="bg-white/5 border border-white/10 rounded-lg p-2 space-y-1">
                                <div className="flex justify-between text-[10px]">
                                  <span className="text-white/60 font-medium">4. Hand Pose & Nails:</span>
                                  <span className="text-[#f3dfa8] font-semibold truncate">{handPresets[avatarHandPose].name}</span>
                                </div>
                                <div className="flex gap-1">
                                  {handPresets.map((hand, idx) => (
                                    <button
                                      key={idx}
                                      onClick={() => setAvatarHandPose(idx)}
                                      className={`flex-1 py-1 px-1 rounded text-[10px] truncate cursor-pointer transition-all border ${
                                        avatarHandPose === idx
                                          ? (isLight ? "bg-black text-white font-semibold border-black" : "bg-[#cba876] text-black font-semibold border-[#cba876]")
                                          : (isLight ? "bg-black/5 border-transparent text-neutral-600 hover:bg-black/10 hover:text-black" : "bg-white/5 border-transparent text-white/60 hover:bg-white/10")
                                      }`}
                                      title={hand.desc}
                                    >
                                      {hand.name.split(" ")[0]}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 1. Mimic Pose Interactive overlay */}
                        {activeToolId === "mimic_pose" && (
                          <div className="p-3.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 space-y-2">
                            <div className="flex items-center justify-between text-xs text-white/75">
                              <span className="font-medium text-[#f3dfa8]">Choose a pose to preview:</span>
                              <span className="text-[11px] text-white/50">{posePresets[selectedPose].desc}</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {posePresets.map((p, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => setSelectedPose(idx)}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs transition-all text-center cursor-pointer ${
                                    selectedPose === idx
                                      ? "bg-white text-black font-semibold shadow-sm"
                                      : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                                  }`}
                                >
                                  {p.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 2. Color Harmony Interactive Overlay */}
                        {activeToolId === "color_harmony" && (
                          <div className="p-3.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 space-y-2.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#f3dfa8]">Select a color theme:</span>
                              <div className="flex gap-1.5">
                                {(["complementary", "triadic", "monochrome"] as const).map((h) => (
                                  <button
                                    key={h}
                                    onClick={() => setSelectedHarmonies(h)}
                                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono capitalize cursor-pointer ${
                                      selectedHarmonies === h
                                        ? (isLight ? "bg-black text-white font-bold" : "bg-[#cba876] text-black font-bold")
                                        : (isLight ? "bg-black/5 text-neutral-600 hover:text-black hover:bg-black/10" : "bg-white/10 text-white/60 hover:text-white")
                                    }`}
                                  >
                                    {h}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                              {colorPalettes[selectedHarmonies].map((swatch, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-2 p-1.5 rounded-lg bg-white/5 border border-white/10"
                                >
                                  <div
                                    className="w-4 h-4 rounded-md border border-white/20 shadow-sm shrink-0"
                                    style={{ backgroundColor: swatch.hex }}
                                  />
                                  <div className="min-w-0">
                                    <span className="text-[10px] text-white/80 font-medium block truncate">
                                      {swatch.name}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 3. Virtual Try-On Layer Switcher */}
                        {activeToolId === "virtual_tryon" && (
                          <div className="p-3.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#f3dfa8]">Garment fitting view:</span>
                              <span className="text-white/50 text-[11px]">Silk Crepe • Tailored Cut</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              {(["rendered", "mesh", "lighting"] as const).map((layer) => (
                                <button
                                  key={layer}
                                  onClick={() => setTryOnLayer(layer)}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs transition-all text-center cursor-pointer ${
                                    tryOnLayer === layer
                                      ? "bg-white text-black font-semibold shadow-sm"
                                      : "bg-white/10 text-white/70 hover:bg-white/20"
                                  }`}
                                >
                                  {layer === "rendered" ? "Final Outfit" : layer === "mesh" ? "Drape Outline" : "Studio Light"}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 4. Complete My Look (Outfit Analysis) */}
                        {activeToolId === "complete_look" && (
                          <div className="p-3.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#f3dfa8]">Suggested matching pieces:</span>
                              <span className="text-white/50 text-[11px]">3 pieces recommended</span>
                            </div>
                            <div className="flex items-center gap-2 overflow-x-auto text-[11px]">
                              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/90 whitespace-nowrap">
                                ✓ Coat: Structured Trench
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/90 whitespace-nowrap">
                                + Bag: Leather Crossbody
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/90 whitespace-nowrap">
                                + Shoes: Alabaster Sneakers
                              </span>
                            </div>
                          </div>
                        )}

                        {/* 5. AI Stylist Occasion Presets */}
                        {activeToolId === "ai_stylist" && (
                          <div className="p-3.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#f3dfa8]">Choose an event:</span>
                              <span className="text-white/50 text-[11px]">{occasionsPresets[selectedOccasion].vibe}</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {occasionsPresets.map((occ, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => setSelectedOccasion(idx)}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs truncate transition-all text-center cursor-pointer ${
                                    selectedOccasion === idx
                                      ? "bg-white text-black font-semibold shadow-sm"
                                      : "bg-white/10 text-white/70 hover:bg-white/20"
                                  }`}
                                  title={occ.title}
                                >
                                  {occ.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 6. Shop the Look Inventory Synchronizer */}
                        {activeToolId === "shop_the_look" && (
                          <div className="p-3.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#f3dfa8]">Featured in this look:</span>
                              <span className="text-white/50 text-[11px]">3/3 items in stock</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {inventoryPieces.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-xs"
                                >
                                  <span className="text-white/90 font-medium block truncate">{item.name}</span>
                                  <div className="flex justify-between text-white/50 text-[11px] mt-0.5">
                                    <span>{item.price}</span>
                                    <span className="text-[#f3dfa8]">{item.status}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Clear, Friendly Descriptions & Actions (6 cols) */}
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full border font-mono text-[11px] ${
                        isLight ? "bg-black/5 border-black/15 text-neutral-700 font-semibold" : "bg-white/5 border-white/15 text-white/70"
                      }`}>
                        Service {currentTool.number}
                      </span>
                      <span className={`${isLight ? "text-neutral-900 font-bold" : "text-[#f3dfa8]"} text-xs font-medium`}>
                        {currentTool.subtitle}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-wide mb-2">
                      {currentTool.title}
                    </h3>
                    <p className="text-sm text-white/60 font-medium">
                      {currentTool.tagline}
                    </p>
                  </div>

                  <p className="text-white/75 text-sm sm:text-base font-light leading-relaxed font-sans">
                    {currentTool.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 py-4 border-y border-white/10">
                    <span className={`text-xs font-semibold uppercase tracking-wider block mb-2 ${isLight ? "text-neutral-700" : "text-white/50"}`}>
                      {t.capabilitiesHeading}
                    </span>
                    {currentTool.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                        <CheckCircle2 className={`w-4 h-4 ${isLight ? "text-neutral-950" : "text-[#cba876]"} shrink-0 mt-0.5`} />
                        <span className="font-sans font-light leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Action Buttons */}
                  <div className="pt-2 space-y-2.5">
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 px-6 rounded-full bg-white text-black font-display text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg no-underline text-center ${
                        isLight ? "hover:bg-neutral-200" : "hover:bg-[#f3dfa8]"
                      }`}
                      id="btn-services-try-waiting-list"
                    >
                      <Wand2 className="w-4 h-4 text-black" />
                      <span>
                        {language === "ar"
                          ? `تجربة ${currentTool.title}`
                          : language === "fr"
                          ? `Essayer ${currentTool.title}`
                          : `Try ${currentTool.title}`}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </a>

                    <button
                      onClick={() => {
                        const nextIdx = (tools.findIndex((x) => x.id === activeToolId) + 1) % tools.length;
                        setActiveToolId(tools[nextIdx].id);
                      }}
                      className="w-full py-3 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white font-display text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center justify-center gap-2"
                      id="btn-next-service-engine"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{t.nextToolLabel}: {tools[(tools.findIndex((x) => x.id === activeToolId) + 1) % tools.length].title}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------- 6-TOOL GRID SHOWCASE ---------------- */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-fadeIn">
            {tools.map((tool) => (
              <div
                key={tool.id}
                className="glass-card rounded-2xl border border-white/10 bg-[#0d0718] hover:border-[#cba876]/40 transition-all duration-300 flex flex-col overflow-hidden group"
                id={`service-card-${tool.id}`}
              >
                {/* Tool Visual Media Card Wrapper (1:1 Aspect Ratio) */}
                <div className="relative aspect-square overflow-hidden bg-zinc-950 border-b border-white/10">
                  <img
                    src={tool.imageSrc}
                    alt={`${tool.title} visual demonstration`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top sm:object-center group-hover:scale-103 transition-transform duration-500 brightness-90 group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Number & Badge Tag */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white/80 font-mono text-[10px] font-semibold">
                      {tool.number}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full backdrop-blur-md border font-mono text-[9px] font-semibold tracking-wider uppercase ${
                      isLight ? "bg-white/95 border-black/20 text-black font-bold" : "bg-black/70 border-white/15 text-[#f3dfa8]"
                    }`}>
                      {tool.badge}
                    </span>
                  </div>

                  {/* Bottom Media Overlay Title */}
                  <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl backdrop-blur-md border ${
                      isLight ? "bg-white/95 border-black/20 text-black shadow-sm" : "bg-black/70 border-white/15 text-[#f3dfa8]"
                    }`}>
                      {tool.icon}
                    </div>
                    <div>
                      <span className="text-[10px] text-white/50 font-mono uppercase tracking-wider block">
                        {tool.subtitle}
                      </span>
                      <h3 className="text-lg font-display font-bold text-white tracking-wide leading-tight">
                        {tool.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Body & Description */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed font-light font-sans">
                    {tool.description}
                  </p>

                  {/* Feature Bullet Pills */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {tool.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-white/60">
                        <div className={`w-1.5 h-1.5 rounded-full ${isLight ? "bg-black" : "bg-[#cba876]"} shrink-0`} />
                        <span className="font-sans font-light">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Action Hook */}
                  <div>
                    <button
                      onClick={() => {
                        setActiveToolId(tool.id);
                        setViewMode("interactive");
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sliders className="w-3 h-3" />
                      <span>Try Interactive Preview</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
