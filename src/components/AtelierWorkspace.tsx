import React, { useState } from "react";
import {
  Sparkles,
  Layers,
  Palette,
  Compass,
  CheckCircle2,
  Lock,
  Building2,
  ChevronRight,
  Eye,
  Check
} from "lucide-react";
import { UserProfile, StyledLook } from "../types";

interface AtelierWorkspaceProps {
  user?: UserProfile | null;
  currency: "TND" | "USD" | "EUR";
  language: "en" | "fr" | "ar";
  theme?: "dark" | "light";
  onSaveLook?: (look: StyledLook) => void;
  onPublishLook?: (look: StyledLook) => void;
  savedLooks?: StyledLook[];
  onNavigate?: (section: string) => void;
}

const CONCEPT_LOOKS: StyledLook[] = [
  {
    id: "concept_1",
    title: "Carthage Sunset Gala Ensemble",
    occasion: "Sunset Gala at Carthage Ruins",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    palette: [
      { name: "Canary Marigold", hex: "#F7C224" },
      { name: "Mediterranean Cyan", hex: "#38BDF8" },
      { name: "Sunset Terracotta", hex: "#D46845" },
      { name: "Alabaster White", hex: "#FAF8F5" },
    ],
    pieces: [
      { id: "p1", name: "Canary Cropped Cashmere Hoodie", category: "Outerwear", description: "Structured streetwear silhouette in golden marigold", price: "380 TND", brand: "Brand X (Atelier Carthage)" },
      { id: "p2", name: "Tailored High-Waist Marigold Jogger", category: "Pants", description: "Tapered drape with custom drawstring hardware", price: "290 TND", brand: "Brand Y (Soleil Studios)" },
      { id: "p3", name: "Minimalist Ivory High-Top Sneakers", category: "Footwear", description: "Full-grain Italian calf leather sneakers", price: "420 TND", brand: "Brand W (L'Étoile Footwear)" },
    ],
    designerNotes: "Inspired by the radiant glow of sunset over Mediterranean shores. Luminous monochrome canary yellow streetwear tailored in ultra-luxe heavyweight French terry, framed by the open cyan sky and warm terracotta court.",
    colorTheory: "High-contrast dynamic harmony between luminous marigold yellow and crisp Mediterranean cyan sky, balanced with terracotta earth tones and clean ivory highlights.",
    createdAt: "2026-07-26",
    language: "en",
  },
  {
    id: "concept_2",
    title: "Paris Fashion Week Avant-Garde Overcoat",
    occasion: "Paris Fashion Week VIP Showcase",
    imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    palette: [
      { name: "Pastel Powder Blue", hex: "#8DB4DE" },
      { name: "Dusty Blush Rose", hex: "#DFA5A9" },
      { name: "Cathedral Stone Ash", hex: "#75717C" },
      { name: "Noir Charcoal", hex: "#2B2930" },
    ],
    pieces: [
      { id: "p4", name: "Powder Blue Double-Breasted Trench", category: "Outerwear", description: "Structured double-breasted wool-blend overcoat", price: "890 TND", brand: "Brand X (Maison El Couture)" },
      { id: "p5", name: "Dusty Rose Leather Crossbody Bag", category: "Accessories", description: "Curved structured saddle bag in soft calfskin", price: "340 TND", brand: "Brand Y (Verona Leatherworks)" },
      { id: "p6", name: "Alabaster Tailored Pleated Trousers", category: "Pants", description: "Wide-leg tailored crepe trousers", price: "310 TND", brand: "Brand W (Palais Vivienne)" },
    ],
    designerNotes: "Structural outerwear merging avant-garde tailoring with delicate pastel hues. Architectural powder blue wool trench paired with a signature dusty rose leather waist bag, set against historic gothic cathedral stone.",
    colorTheory: "Sophisticated pastel triad pairing serene powder blue with subtle blush rose accents, anchored by architectural cathedral stone gray and crisp alabaster.",
    createdAt: "2026-07-26",
    language: "en",
  },
  {
    id: "concept_3",
    title: "Sidi Bou Said Midnight Yachting Suit",
    occasion: "Quiet Luxury Evening Soirée",
    imageUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=800&q=80",
    palette: [
      { name: "Midnight Obsidian Noir", hex: "#121214" },
      { name: "Architectural Stone Greige", hex: "#A89F91" },
      { name: "Smoked Silver Slate", hex: "#636B78" },
      { name: "Sunlit Warm Alabaster", hex: "#E8DDD1" },
    ],
    pieces: [
      { id: "p7", name: "Satin Peak-Lapel Tailored Blazer", category: "Outerwear", description: "Structured single-breasted wool-silk blazer with satin contrast lapels", price: "720 TND", brand: "Brand X (Sidi Bou Riviera)" },
      { id: "p8", name: "Fitted Obsidian Oxford Shirt", category: "Tops", description: "Tailored matte cotton-poplin button-down with hidden placket", price: "260 TND", brand: "Brand Y (Soleil Sartorial)" },
      { id: "p9", name: "Smoked Silver Round Sunglasses", category: "Accessories", description: "Ultralight titanium frame with graduated gradient lenses", price: "340 TND", brand: "Brand W (L'Optique Tunisienne)" },
    ],
    designerNotes: "Monochromatic evening elegance tailored for private yacht soirées and gala evenings. A structured obsidian black suit jacket featuring refined peak satin lapels, styled over a crisp black shirt with statement smoked silver round eyewear.",
    colorTheory: "High-contrast monochrome palette built around rich obsidian noir and smoked slate silver, balanced by the architectural warm limestone greige background and luminous highlights.",
    createdAt: "2026-07-26",
    language: "en",
  },
];

export default function AtelierWorkspace({
  currency,
  language,
  theme = "dark",
  onNavigate,
}: AtelierWorkspaceProps) {
  const isLight = theme === "light";
  const [selectedLook, setSelectedLook] = useState<StyledLook>(CONCEPT_LOOKS[0]);
  const [activeCapabilityIndex, setActiveCapabilityIndex] = useState<number>(0);
  const [activePipelinePhase, setActivePipelinePhase] = useState<number>(0);

  const isRtl = language === "ar";

  const t = {
    en: {
      eyebrow: "Digital Atelier Craftsmanship",
      title: "How Maison Chromora Works",
      subtitle: "A thoughtful four-step process bringing together high-fashion styling, color harmony, and direct boutique shopping.",
      capTitle: "Four Pillars of the Atelier",
      capSubtitle: "Designed to help you curate your personal wardrobe with confidence and ease.",
      lookbookTitle: "Sample Styled Looks",
      lookbookSubtitle: "Explore example outfits styled by the Maison Chromora digital atelier.",
      specsTitle: "Garment Details & Color Palette",
      techTitle: "The Styling Process",
      techSubtitle: "From uploading your silhouette to receiving your completed look and matching pieces.",
      noticeTitle: "Private Preview Access",
      noticeDesc: "The live interactive styling tools are currently in private preview for verified partner brands and waitlist members.",
      btnWaitlist: "Join Waiting List",
      btnBrand: "B2B Brand Portal",
      btnHome: "Return to Home Page",
    },
    fr: {
      eyebrow: "Savoir-Faire Digital",
      title: "Comment Fonctionne Maison Chromora",
      subtitle: "Un parcours en quatre étapes alliant haute couture, harmonie des teintes et accès direct aux boutiques de créateurs.",
      capTitle: "Les 4 Piliers de l'Atelier",
      capSubtitle: "Conçus pour vous aider à composer votre garde-robe avec simplicité et élégance.",
      lookbookTitle: "Exemples de Silhouettes",
      lookbookSubtitle: "Découvrez des exemples de tenues créées par l'atelier numérique Chromora.",
      specsTitle: "Détails de la Tenue & Palette",
      techTitle: "Le Déroulement du Stylisme",
      techSubtitle: "De l'envoi de votre photo à la réception de votre tenue complète et de ses accessoires.",
      noticeTitle: "Accès en Avant-Première",
      noticeDesc: "Les outils de stylisme direct sont actuellement en avant-première privée pour les marques partenaires et membres inscrits.",
      btnWaitlist: "Rejoindre la Liste",
      btnBrand: "Portail de Marque",
      btnHome: "Retour à l'Accueil",
    },
    ar: {
      eyebrow: "حرفية الأتيليه الرقمي",
      title: "كيف يعمل ميزون كرومورا",
      subtitle: "مسار عملي من أربع خطوات يجمع بين تنسيق الأزياء الراقية، توازن الألوان، والتسوق المباشر من الماركات المعتمدة.",
      capTitle: "ركائز الأتيليه الأربعة",
      capSubtitle: "صُممت لمساعدتك على اختيار وتنسيق خزانة ملابسكِ بكل ثقة وأناقة.",
      lookbookTitle: "معرض الإطلالات النموذجية",
      lookbookSubtitle: "استكشفي أمثلة حقيقية على الإطلالات المنسقة عبر أتيليه كرومورا.",
      specsTitle: "تفاصيل القطع والألوان",
      techTitle: "مراحل تنسيق الإطلالة",
      techSubtitle: "من رفع صورتكِ إلى الحصول على إطلالة متكاملة مع نصائح التنسيق وروابط الشراء.",
      noticeTitle: "إشعار الوصول المسبق",
      noticeDesc: "أدوات التنسيق المباشرة متاحة حالياً كمعاينة خاصة لشركائنا من العلامات التجارية والمسجلين في قائمة الانتظار.",
      btnWaitlist: "الانضمام لقائمة الانتظار",
      btnBrand: "بوابة العلامات التجارية",
      btnHome: "العودة إلى الصفحة الرئيسية",
    },
  }[language];

  const capabilities = [
    {
      id: "cap_1",
      number: "01",
      icon: <Layers className="w-5 h-5" />,
      title: language === "ar" ? "القياس الافتراضي الطبيعي" : language === "fr" ? "Essayage Virtuel Naturel" : "Natural Garment Fitting",
      desc: language === "ar" ? "معاينة واقعية لانسيابية الأقمشة وثنياتها (الحرير، الصوف، الجلد) على صورتكِ دون الحاجة لغرفة قياس." : language === "fr" ? "Visualisez la coupe et le tombé des matières (soie, laine, cuir) directement sur votre photo sans cabine d'essayage." : "Preview how silk, wool, and leather naturally drape on your personal silhouette before buying.",
      tag: language === "ar" ? "انسيابية الأقمشة" : language === "fr" ? "Tombé fluide" : "True-to-Life Fit",
    },
    {
      id: "cap_2",
      number: "02",
      icon: <Palette className="w-5 h-5" />,
      title: language === "ar" ? "اختيار الألوان المتناسقة" : language === "fr" ? "Harmonie des Couleurs" : "Flattering Color Palettes",
      desc: language === "ar" ? "اكتشاف الدرجات والألوان التي تبرز جمال بشرتك وتتناغم مع الإضاءة ونوع المناسبة." : language === "fr" ? "Découvrez les teintes qui subliment votre teint et s'accordent avec l'ambiance de votre sortie." : "Discover flattering shades that complement your skin tone, natural lighting, and event setting.",
      tag: language === "ar" ? "تناسق نغمات البشرة" : language === "fr" ? "Accord de teintes" : "Skin Tone Matching",
    },
    {
      id: "cap_3",
      number: "03",
      icon: <Compass className="w-5 h-5" />,
      title: language === "ar" ? "تنسيق مخصص للمناسبات" : language === "fr" ? "Tenues par Occasion" : "Event & Occasion Styling",
      desc: language === "ar" ? "اقتراحات إطلالات كاملة ومناسبة تماماً لنوع المناسبة: عشاء رسمي، حفل زفاف، أو عطلة أسبوعية." : language === "fr" ? "Des propositions de tenues adaptées pour vos soirées, mariages, réunions ou week-ends décontractés." : "Complete outfits tailored for your exact event: evening galas, weddings, business, or weekend outings.",
      tag: language === "ar" ? "جاهز للمناسبة" : language === "fr" ? "Prêt à porter" : "Event Ready",
    },
    {
      id: "cap_4",
      number: "04",
      icon: <Building2 className="w-5 h-5" />,
      title: language === "ar" ? "قطع حقيقية من الماركات" : language === "fr" ? "Collections Réelles" : "Verified Brand Collections",
      desc: language === "ar" ? "ربط مباشر بكتالوجات المتاجر الشريكة المعتمدة مع أسعار واضحة وتوفر فعلي للمقاسات." : language === "fr" ? "Accès direct aux boutiques partenaires avec prix réels, stocks vérifiés et commande en un clic." : "Direct access to partner boutique catalogs with real prices, verified stock, and instant ordering.",
      tag: language === "ar" ? "ماركات معتمدة" : language === "fr" ? "Boutiques certifiées" : "Authentic Boutiques",
    },
  ];

  const pipelinePhases = [
    {
      phase: "01",
      stepNumber: "Step 01",
      name: language === "ar" ? "اختيار القوام والقطعة الأساسية" : language === "fr" ? "Sélection de la silhouette & tenue" : "Select Your Silhouette & Garment",
      badge: language === "ar" ? "الخطوة الأولى" : language === "fr" ? "Étape 1" : "Fitting Foundation",
      desc: language === "ar" ? "ارفعي صورتكِ أو اختاري عارضة، ثم حددي القطعة التي ترغبين في قياسها أو تنسيقها لتحديد الأبعاد المناسبة." : language === "fr" ? "Envoyez votre photo ou choisissez un modèle, puis sélectionnez le vêtement à essayer pour adapter les proportions." : "Upload your photo or select a digital model, then choose the key garment you want to try on or build an outfit around.",
      keyHighlight: language === "ar" ? "تحديد أبعاد الجسم والقامة تلقائياً" : language === "fr" ? "Adaptation automatique aux proportions" : "Naturally aligns with your personal body proportions",
    },
    {
      phase: "02",
      stepNumber: "Step 02",
      name: language === "ar" ? "تنسيق لوحة الألوان" : language === "fr" ? "Harmonisation des teintes" : "Harmonize the Color Palette",
      badge: language === "ar" ? "الخطوة الثانية" : language === "fr" ? "Étape 2" : "Color Curation",
      desc: language === "ar" ? "نقترح لوحة ألوان متوازنة تناسب لون بشرتكِ وقطعكِ الأساسية، لتضمني أن تكون كل تفصيلة متناسقة ومشرقة." : language === "fr" ? "Nous composons une palette équilibrée qui met en valeur votre teint et s'accorde avec vos pièces maîtresses." : "We curate a balanced color scheme that complements your natural skin tone, clothing shades, and event lighting.",
      keyHighlight: language === "ar" ? "لوحة ألوان متناسقة للنهار والسهرة" : language === "fr" ? "Accords harmonieux pour toute occasion" : "Coordinated shades for both day and evening lighting",
    },
    {
      phase: "03",
      stepNumber: "Step 03",
      name: language === "ar" ? "محاكاة انسيابية القماش" : language === "fr" ? "Rendu du drapé & des matières" : "Simulate Fabric Drape & Fall",
      badge: language === "ar" ? "الخطوة الثالثة" : language === "fr" ? "Étape 3" : "Natural Drape",
      desc: language === "ar" ? "تظهر الملابس بانسيابية طبيعية وثنيات واقعية تعكس طبيعة القماش، سواء كان حريراً خفيفاً أو صوفاً دافئاً." : language === "fr" ? "Visualisez les plis et la fluidité des matières réelles : soie fluide, cachemire doux ou cuir structuré." : "Preview how the garment naturally falls, folds, and moves, accurately representing silk, cashmere, wool, or leather.",
      keyHighlight: language === "ar" ? "مظهر واقعي للأقمشة في مختلف الوضعيات" : language === "fr" ? "Rendu réaliste dans toutes les postures" : "Lifelike fabric texture and motion across different poses",
    },
    {
      phase: "04",
      stepNumber: "Step 04",
      name: language === "ar" ? "الإطلالة النهائية وروابط الشراء" : language === "fr" ? "Look final & achat direct" : "Finished Look & Direct Shopping",
      badge: language === "ar" ? "الخطوة الرابعة" : language === "fr" ? "Étape 4" : "Complete Look",
      desc: language === "ar" ? "تحصلين على إطلالة متكاملة مع الحذاء والحقيبة والإكسسوار المناسب، مع روابط مباشرة لشرائها من المتاجر المعتمدة." : language === "fr" ? "Recevez votre tenue complète avec chaussures et accessoires coordonnés, prêts à commander chez nos partenaires." : "Receive your completed head-to-toe look with matching accessories, style tips, and direct links to shop real items.",
      keyHighlight: language === "ar" ? "إطلالة متكاملة مع أسعار واضحة وروابط شراء" : language === "fr" ? "Tenue complète avec prix et liens boutiques" : "Complete outfit breakdown with live brand prices and direct links",
    },
  ];

  return (
    <section
      className={`py-24 px-4 sm:px-6 max-w-7xl mx-auto relative overflow-hidden ${isRtl ? "rtl" : "ltr"}`}
      id="workspace"
    >
      <span className="section-watermark" aria-hidden="true">
        ATELIER
      </span>

      <div className="max-w-7xl mx-auto space-y-20 relative z-10">
        
        {/* ---------------- SECTION TITLE & OVERVIEW ---------------- */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="eyebrow-center">{t.eyebrow}</span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white section-title"
            id="atelier-section-title"
          >
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* ---------------- 1. CORE PILLARS (Clean Minimalist Grid) ---------------- */}
        <div className="space-y-8">
          <div className="text-center space-y-1">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">{t.capTitle}</h3>
            <p className="text-xs sm:text-sm text-white/50">{t.capSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, idx) => {
              const isSelected = activeCapabilityIndex === idx;
              return (
                <div
                  key={cap.id}
                  onClick={() => setActiveCapabilityIndex(idx)}
                  className={`glass-card p-6 rounded-2xl border transition-all duration-200 space-y-4 cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? (isLight ? "border-neutral-900 bg-white shadow-md" : "border-[#cba876] bg-[#160d26] shadow-[0_4px_20px_rgba(203,168,118,0.12)]")
                      : (isLight ? "border-black/10 bg-white/70 hover:border-black/20 hover:bg-white" : "border-white/10 bg-[#0d0718] hover:border-white/20 hover:bg-[#120a20]")
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                        isSelected
                          ? (isLight ? "bg-black/5 border-black/20 text-black font-bold" : "bg-[#cba876]/15 border-[#cba876]/40 text-[#f3dfa8]")
                          : (isLight ? "bg-black/5 border-black/10 text-neutral-600" : "bg-white/5 border-white/10 text-white/60")
                      }`}
                    >
                      {cap.icon}
                    </div>
                    <span className={`font-mono text-xs font-semibold ${isLight ? "text-neutral-500" : "text-white/40"}`}>{cap.number}</span>
                  </div>

                  <div>
                    <span className={`text-[11px] font-medium block mb-1 ${isLight ? "text-neutral-900 font-bold" : "text-[#f3dfa8]"}`}>
                      {cap.tag}
                    </span>
                    <h4 className="text-base font-bold text-white font-display leading-snug">
                      {cap.title}
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light font-sans">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------------- 2. CLEAN 4-STEP STYLING PROCESS ---------------- */}
        <div className="glass-card rounded-3xl border border-white/10 bg-[#0d0718] p-6 sm:p-10 shadow-2xl relative overflow-hidden space-y-8">
          {/* Header & Step Selector */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6 relative z-10">
            <div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">{t.techTitle}</h3>
              <p className="text-xs sm:text-sm text-white/60 font-light max-w-2xl mt-1">{t.techSubtitle}</p>
            </div>

            {/* Interactive Step Navigator */}
            <div className="flex items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10">
              {pipelinePhases.map((phase, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePipelinePhase(idx)}
                  className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer ${
                    activePipelinePhase === idx
                      ? "bg-white text-black font-bold shadow-sm"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span>{phase.stepNumber}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4-Step Connected Flow Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {pipelinePhases.map((phase, idx) => {
              const isActive = activePipelinePhase === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActivePipelinePhase(idx)}
                  className={`p-5 rounded-2xl border transition-all duration-200 space-y-3 cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                    isActive
                      ? (isLight ? "bg-white border-neutral-900 shadow-md" : "bg-[#160d26] border-[#cba876] shadow-[0_4px_20px_rgba(203,168,118,0.12)]")
                      : (isLight ? "bg-black/[0.02] border-black/10 hover:bg-black/[0.04] hover:border-black/20" : "bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20")
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs font-semibold px-2 py-0.5 rounded-md border ${
                        isActive 
                          ? (isLight ? "bg-black/10 text-black border-black/20 font-bold" : "bg-[#cba876]/20 text-[#f3dfa8] border-[#cba876]/40")
                          : (isLight ? "bg-black/5 text-neutral-600 border-black/10" : "bg-white/5 text-white/40 border-white/10")
                      }`}>
                        {phase.stepNumber}
                      </span>
                      <span className={`text-[10px] ${isLight ? "text-neutral-500 font-medium" : "text-white/40"}`}>
                        {phase.badge}
                      </span>
                    </div>

                    <h4 className="font-bold text-white text-sm sm:text-base font-display leading-snug">
                      {phase.name}
                    </h4>

                    <p className="text-xs text-white/65 font-light leading-relaxed font-sans">
                      {phase.desc}
                    </p>
                  </div>

                  <div className={`pt-3 border-t text-xs font-sans ${
                    isLight ? "border-black/10 text-neutral-900 font-semibold" : "border-white/10 text-[#f3dfa8]/90 font-light"
                  }`}>
                    {phase.keyHighlight}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Step Details Banner */}
          <div className={`p-6 rounded-2xl border space-y-3 relative z-10 ${
            isLight ? "bg-white/80 border-black/10 shadow-sm" : "bg-black/50 border-white/10"
          }`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center font-mono font-bold text-sm ${
                  isLight ? "bg-black text-white border-black" : "bg-white/10 border-white/20 text-white"
                }`}>
                  {pipelinePhases[activePipelinePhase].phase}
                </div>
                <div>
                  <span className={`text-xs font-medium block ${isLight ? "text-neutral-900 font-bold" : "text-[#f3dfa8]"}`}>
                    {pipelinePhases[activePipelinePhase].badge}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-white font-display">
                    {pipelinePhases[activePipelinePhase].name}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActivePipelinePhase((prev) => (prev > 0 ? prev - 1 : pipelinePhases.length - 1))}
                  className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white text-xs font-semibold cursor-pointer transition-all"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => setActivePipelinePhase((prev) => (prev < pipelinePhases.length - 1 ? prev + 1 : 0))}
                  className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white text-xs font-semibold cursor-pointer transition-all"
                >
                  Next →
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed font-sans pt-1">
              {pipelinePhases[activePipelinePhase].desc}
            </p>
          </div>
        </div>

        {/* ---------------- 3. INFORMATIONAL LOOKBOOK SHOWCASE ---------------- */}
        <div className="space-y-8">
          <div className="text-center space-y-1">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
              {t.lookbookTitle}
            </h3>
            <p className="text-xs sm:text-sm text-white/50">{t.lookbookSubtitle}</p>
          </div>

          {/* Lookbook Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {CONCEPT_LOOKS.map((look) => (
              <button
                key={look.id}
                onClick={() => setSelectedLook(look)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedLook.id === look.id
                    ? "bg-white text-black font-bold shadow-md"
                    : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                {look.title}
              </button>
            ))}
          </div>

          {/* Selected Lookbook Presentation Card */}
          {selectedLook && (
            <div className="glass-card rounded-3xl border border-white/10 bg-[#0d0718] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center shadow-2xl">
              {/* Image & Palette Column (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-xl group">
                  <img
                    src={selectedLook.imageUrl}
                    alt={selectedLook.title}
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <span className="text-[10px] text-[#f3dfa8] font-medium uppercase tracking-wider block">
                      {selectedLook.occasion}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-white font-display">
                      {selectedLook.title}
                    </h4>
                  </div>
                </div>

                {/* Color Palette Row */}
                <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-2">
                  <span className="text-[11px] text-white/50 block font-medium">Harmonized Palette:</span>
                  <div className="grid grid-cols-4 gap-2">
                    {selectedLook.palette.map((swatch, idx) => (
                      <div key={idx} className="space-y-1">
                        <div
                          className="h-6 rounded-md border border-white/15 shadow-sm"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-[9px] text-white/60 block truncate">{swatch.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Garment Pieces & Styling Details Column (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className={`text-xs font-medium block mb-1 ${isLight ? "text-neutral-900 font-bold" : "text-[#f3dfa8]"}`}>
                    {selectedLook.occasion}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-wide">
                    {selectedLook.title}
                  </h3>
                </div>

                {/* Designer Notes */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="text-xs font-semibold text-white/60 uppercase tracking-wider block">
                    Styling Notes
                  </span>
                  <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed font-sans">
                    {selectedLook.designerNotes}
                  </p>
                </div>

                {/* Pieces Breakdown */}
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-white/50 uppercase tracking-wider block">
                    Featured Garments & Accessories
                  </span>
                  <div className="space-y-2">
                    {selectedLook.pieces.map((piece) => (
                      <div
                        key={piece.id}
                        className="p-3 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <h5 className="text-xs sm:text-sm font-semibold text-white truncate">
                            {piece.name}
                          </h5>
                          <span className="text-[11px] text-white/45 block truncate">
                            {piece.brand} • {piece.category}
                          </span>
                        </div>
                        <span className={`text-xs sm:text-sm font-semibold shrink-0 font-mono ${
                          isLight ? "text-neutral-950 font-bold" : "text-[#f3dfa8]"
                        }`}>
                          {piece.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ---------------- 4. PRIVATE PREVIEW ACCESS NOTICE ---------------- */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#140b22] border border-purple-500/30 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-purple-900/40 border border-purple-400/30 flex items-center justify-center text-purple-300 mx-auto">
            <Lock className={`w-6 h-6 ${isLight ? "text-neutral-950" : "text-champagne"}`} />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              {t.noticeTitle}
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
              {t.noticeDesc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-8 py-3.5 rounded-full bg-white text-black font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md inline-flex items-center gap-2 ${
                isLight ? "hover:bg-neutral-200" : "hover:bg-champagne hover:text-black"
              }`}
            >
              <span>{t.btnWaitlist}</span>
              <ChevronRight className="w-4 h-4" />
            </a>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdIkQyUCjD14JyAejHeftTbDns7SV0YALAU-8Rqy0nulPEG0w/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs sm:text-sm tracking-wider transition-all cursor-pointer inline-flex items-center justify-center no-underline"
            >
              {t.btnBrand}
            </a>

            {onNavigate && (
              <button
                onClick={() => onNavigate("landing")}
                className="px-8 py-3.5 rounded-full bg-transparent hover:bg-white/5 text-white/60 hover:text-white text-xs sm:text-sm tracking-wider transition-all cursor-pointer"
              >
                {t.btnHome}
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
