import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Award,
  Users,
  TrendingUp,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Gift,
  Zap,
  Globe2,
  DollarSign,
  Crown,
  ChevronRight,
  Sliders,
  Send,
  HelpCircle,
  FileCheck,
  Star,
  Layers,
  ArrowRight,
  Check
} from "lucide-react";
import { UserProfile } from "../types";

interface BrandAmbassadorsProps {
  user: UserProfile | null;
  onNavigate: (section: string) => void;
  language: "en" | "fr" | "ar";
  currency?: "TND" | "USD" | "EUR";
  theme?: "dark" | "light";
}

export default function BrandAmbassadors({
  onNavigate,
  language,
  currency = "USD",
  theme = "dark",
}: BrandAmbassadorsProps) {
  const isLight = theme === "light";
  const [selectedTier, setSelectedTier] = useState<"silver" | "gold" | "platinum">("platinum");
  const [clientCount, setClientCount] = useState<number>(35);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyForm, setApplyForm] = useState({
    name: "",
    email: "",
    instagram: "",
    tiktok: "",
    followers: "10k-50k",
    country: "Tunisia",
    bio: "",
  });
  const [applySubmitted, setApplySubmitted] = useState(false);

  const isRtl = language === "ar";

  const t = {
    en: {
      backBtn: "Back to Maison Home",
      programBadge: "Maison Chromora • Creator Ecosystem",
      mainTitle: "The Brand Ambassadors System",
      mainSubtitle:
        "An elite creator partnership program designed for fashion stylists, digital influencers, and luxury connoisseurs. Drive the future of virtual haute-couture fitting while earning substantial revenue shares and bespoke privileges.",
      coreRoleHeading: "The Role & Mission of a Brand Ambassador",
      coreRoleDesc:
        "As a Maison Chromora Brand Ambassador, you are the digital tastemaker of our virtual couture house. You bridge the gap between discerning fashion clients and our AI-powered atelier.",
      perksTitle: "Tiered Growth Architecture & Privileges",
      perksSubtitle: "Progress through our three prestige tiers to unlock compounding commissions and bespoke couture benefits.",
      calculatorTitle: "Interactive Creator Earnings & Perks Calculator",
      calculatorSubtitle: "Slide to estimate your monthly client referrals and calculate your projected revenue share:",
      clientsReferredLabel: "Monthly Referred Atelier Clients:",
      tierUnlockedLabel: "Unlocked Status Tier:",
      estimatedMonthlyRevenue: "Estimated Monthly Revenue (B2C Baseline):",
      roadmapTitle: "4-Stage Ambassador Onboarding Roadmap",
      roadmapSubtitle: "From application to international fashion week access in four clear phases.",
      waitlistBtn: "Join the Waiting List",
      faqTitle: "Frequently Asked Questions",
    },
    fr: {
      backBtn: "Retour à l'Accueil",
      programBadge: "Maison Chromora • Écosystème Créateurs",
      mainTitle: "Le Système d'Ambassadeurs de Marque",
      mainSubtitle:
        "Un programme d'élite pour stylistes, créateurs de contenu et passionnés de haute couture. Accompagnez la révolution du stylisme virtuel tout en bénéficiant de commissions attractives et d'avantages exclusifs.",
      coreRoleHeading: "Rôle & Mission de l'Ambassadeur",
      coreRoleDesc:
        "En tant qu'Ambassadeur Maison Chromora, vous êtes le curateur digital de notre maison de couture. Vous guidez vos clients et votre communauté vers l'expérience de l'atelier virtuel.",
      perksTitle: "Architecture des Niveaux & Privilèges",
      perksSubtitle: "Évoluez à travers trois niveaux d'excellence pour débloquer des commissions croissantes et des services sur-mesure.",
      calculatorTitle: "Calculateur de Revenus & Avantages",
      calculatorSubtitle: "Ajustez le nombre de clients mensuels pour estimer vos gains et avantages :",
      clientsReferredLabel: "Clients référés par mois :",
      tierUnlockedLabel: "Statut Débloqué :",
      estimatedMonthlyRevenue: "Revenu Mensuel Estimé (Base B2C) :",
      roadmapTitle: "Parcours d'Intégration en 4 Étapes",
      roadmapSubtitle: "De la candidature jusqu'aux défilés de mode internationaux.",
      waitlistBtn: "Rejoindre la Liste d'Attente",
      faqTitle: "Questions Fréquentes",
    },
    ar: {
      backBtn: "العودة إلى الصفحة الرئيسية",
      programBadge: "دار كرومورا • منظومة صناع المحتوى",
      mainTitle: "نظام سفراء العلامة التجارية",
      mainSubtitle:
        "برنامج شراكة نخبوي لمصممي الأزياء، والمؤثرين، ورواد الأناقة. كوني صلة الوصل بين عملائك والأتيليه الافتراضي مع تحقيق عوائد مالية مجزية ومزايا حصرية.",
      coreRoleHeading: "دور ورسالة سفير العلامة التجارية",
      coreRoleDesc:
        "بصفتك سفيراً لدار كرومورا، تمثلين الذوق الرفيع والرؤية المستقبلية للموضة الرقمية. تساعدين عملاءك ومتابعيك على اكتشاف تجربة القياس التوليدي ثلاثي الأبعاد.",
      perksTitle: "هيكلية المستويات والمزايا الحصرية",
      perksSubtitle: "تدرجي عبر ثلاثة مستويات مرموقة لفتح نسب عمولة تصاعدية ومكافآت مخصصة.",
      calculatorTitle: "حاسبة الأرباح التفاعلية ومزايا السفير",
      calculatorSubtitle: "قومي بتحريك المؤشر لتقدير عدد العملاء شهرياً وحساب العائد المتوقع:",
      clientsReferredLabel: "عدد العملاء المحالين شهرياً:",
      tierUnlockedLabel: "المستوى المكتسب:",
      estimatedMonthlyRevenue: "العائد المالي التقديري شهرياً (عمولة B2C):",
      roadmapTitle: "خارطة طريق الانضمام في 4 مراحل",
      roadmapSubtitle: "من تقديم الطلب وحتى حضور أسابيع الموضة العالمية.",
      waitlistBtn: "الانضمام إلى قائمة الانتظار",
      faqTitle: "الأسئلة الشائعة",
    },
  }[language];

  // Currency multiplier & symbol
  const currencySymbol = currency === "TND" ? "TND" : currency === "EUR" ? "€" : "$";
  const unitPrice = currency === "TND" ? 180 : currency === "EUR" ? 60 : 65;

  // Compute tier and earnings from clientCount with new commission architecture:
  // Silver: 22% B2C | 33% B2B (1 to 10 clients)
  // Gold: 27% B2C | 37% B2B (From 10+ to 50 clients)
  // Platinum: 50% B2C | 60% B2B (50+ clients)
  let currentTier: "silver" | "gold" | "platinum" = "silver";
  let commissionRate = 0.22; // 22% B2C
  let b2bCommissionRate = 0.33; // 33% B2B

  if (clientCount >= 50) {
    currentTier = "platinum";
    commissionRate = 0.50; // 50% B2C
    b2bCommissionRate = 0.60; // 60% B2B
  } else if (clientCount >= 10) {
    currentTier = "gold";
    commissionRate = 0.27; // 27% B2C
    b2bCommissionRate = 0.37; // 37% B2B
  }

  const estimatedEarnings = Math.round(clientCount * unitPrice * commissionRate);

  const tiersData = {
    silver: {
      name: "Silver Ambassador",
      badge: "🥉 Tier 01",
      commission: "22% B2C | 33% B2B Recurring Commission",
      b2cRate: "22% B2C",
      b2bRate: "33% B2B",
      target: "1 - 10 Clients / Month",
      color: "border-purple-400/40 bg-purple-950/30 text-purple-200",
      perks: [
        "22% B2C Recurring Commission on individual style subscriptions",
        "33% B2B Recurring Commission on boutique brand onboardings",
        "Personalized Ambassador Tracking Code & Custom Affiliate Link",
        "Free 50 Virtual Try-On Generations per month in Chromora Atelier",
        "Access to the Ambassador Private Slack/Discord Network",
        "Early Beta Access to newly deployed AI Stylist tools",
        "Monthly payouts via direct bank transfer or Wise",
      ],
    },
    gold: {
      name: "Gold Ambassador",
      badge: "🥇 Tier 02",
      commission: "27% B2C | 37% B2B Recurring Commission",
      b2cRate: "27% B2C",
      b2bRate: "37% B2B",
      target: "From 10+ to 50 Clients / Month",
      color: "border-amber-500/50 bg-amber-950/30 text-amber-300",
      perks: [
        "All Silver benefits included",
        "27% B2C Revenue share on all membership subscriptions",
        "37% B2B Revenue share on all partner boutique catalog contracts",
        "Custom 3D Digital Avatar created from your personal photoshoots",
        "Dedicated VIP Concierge & Creative Stylist Support",
        "Featured Spotlight in the Maison Community Showcase",
        "Co-branded promo campaigns with partner labels",
      ],
    },
    platinum: {
      name: "Platinum Ambassador",
      badge: "👑 Tier 03 (Master)",
      commission: "50% B2C | 60% B2B Recurring Commission + Royalties",
      b2cRate: "50% B2C",
      b2bRate: "60% B2B",
      target: "50+ Clients / Month",
      color: "border-amber-400 bg-[#160b24] text-amber-200 shadow-2xl",
      perks: [
        "All Gold benefits included",
        "Top-tier 50% lifetime revenue share on every referred consumer client",
        "Industry-leading 60% recurring commission on enterprise B2B brand packages",
        "VIP All-Access Pass to Paris & Milan Fashion Week partner events",
        "Exclusive physical couture pieces gifted by Maison partner brands",
        "Direct input into Maison Chromora's AI model roadmap and styling datasets",
        "Quarterly cash bonuses for top-performing creators",
      ],
    },
  };

  const coreRoles = [
    {
      icon: <Sparkles className="w-6 h-6 text-amber-300" />,
      title: "Digital Haute Couture Curator",
      desc: "Introduce high-fashion enthusiasts, boutique clients, and your followers to virtual draping and zero-waste styling technology.",
    },
    {
      icon: <DollarSign className="w-6 h-6 text-emerald-400" />,
      title: "High-Margin Revenue Share",
      desc: "Earn up to 25% recurring monthly commission on all client subscriptions, Atelier credits, and bespoke fashion orders.",
    },
    {
      icon: <Globe2 className="w-6 h-6 text-purple-300" />,
      title: "Global Fashion Week Networking",
      desc: "Connect with Paris, Milan, and Tunis fashion houses, stylists, and premier luxury labels collaborating with Chromora.",
    },
    {
      icon: <Crown className="w-6 h-6 text-amber-400" />,
      title: "Personalized AI Digital Twin",
      desc: "Receive a proprietary AI fashion model trained on your likeness to showcase luxury designer collections effortlessly.",
    },
  ];

  const roadmapSteps = [
    {
      phase: "PHASE 01",
      title: "Application & Curation",
      desc: "Submit your social portfolio or styling background. Our creative council reviews your aesthetic alignment within 48 hours.",
      icon: <FileCheck className="w-5 h-5 text-amber-300" />,
    },
    {
      phase: "PHASE 02",
      title: "Credentialing & Custom Code",
      desc: "Receive your exclusive ambassador dashboard, dedicated referral tracking links, and complimentary atelier credits.",
      icon: <ShieldCheck className="w-5 h-5 text-purple-300" />,
    },
    {
      phase: "PHASE 03",
      title: "Campaign Kit & Virtual Assets",
      desc: "Access our creator kit featuring high-resolution 3D garment renders, video templates, and lookbook previews.",
      icon: <Layers className="w-5 h-5 text-emerald-300" />,
    },
    {
      phase: "PHASE 04",
      title: "Tier Scaling & VIP Access",
      desc: "Climb from Silver to Gold and Platinum as your client network grows, receiving automatic monthly payouts and fashion week passes.",
      icon: <Award className="w-5 h-5 text-amber-400" />,
    },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplySubmitted(true);
    setTimeout(() => {
      setApplySubmitted(false);
      setApplyModalOpen(false);
      setApplyForm({
        name: "",
        email: "",
        instagram: "",
        tiktok: "",
        followers: "10k-50k",
        country: "Tunisia",
        bio: "",
      });
    }, 2800);
  };

  return (
    <div className={`min-h-screen ${isLight ? "bg-[#fafaf9] text-neutral-900" : "bg-[#07040d] text-neutral-100"} py-12 px-4 sm:px-6 lg:px-8 relative font-sans ${isRtl ? "rtl" : "ltr"}`}>
      {/* Background ambient lighting */}
      {!isLight && (
        <>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-purple-900/15 blur-[160px] pointer-events-none rounded-full" />
          <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-amber-900/10 blur-[140px] pointer-events-none rounded-full" />
        </>
      )}

      <motion.div 
        className="max-w-7xl mx-auto relative z-10 space-y-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        
        {/* Navigation & Header */}
        <div>
          <div className={`flex items-center justify-between mb-8 pb-4 border-b ${isLight ? "border-black/10" : "border-purple-900/30"}`}>
            <button
              onClick={() => onNavigate("landing")}
              className={`flex items-center gap-2 text-sm ${isLight ? "text-neutral-700 hover:text-black" : "text-white/70 hover:text-amber-300"} transition-colors cursor-pointer group font-display`}
              id="btn-back-to-home"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>{t.backBtn}</span>
            </button>
            <div className={`flex items-center gap-2 text-xs font-mono ${isLight ? "text-neutral-900 bg-neutral-100 border-neutral-300" : "text-amber-400/90 bg-amber-950/40 border-amber-500/30"} px-3.5 py-1.5 rounded-full border`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.programBadge}</span>
            </div>
          </div>

          {/* Hero Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className={isLight ? "eyebrow-center text-neutral-900 font-bold" : "eyebrow-center"}>Elite Creator Partnership</span>
            <h1 className={`text-4xl sm:text-5xl md:text-6xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"} tracking-tight section-title`} id="ambassadors-title">
              {t.mainTitle}
            </h1>
            <p className={`text-base sm:text-lg ${isLight ? "text-neutral-600" : "text-white/70"} font-light leading-relaxed`}>
              {t.mainSubtitle}
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-8 py-3.5 rounded-full ${
                  isLight
                    ? "bg-black hover:bg-neutral-800 text-white shadow-md"
                    : "bg-amber-400 hover:bg-amber-300 text-black shadow-[0_0_25px_rgba(251,191,36,0.25)]"
                } font-bold font-display text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center gap-2`}
                id="btn-ambassador-waitlist"
              >
                <span>{t.waitlistBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => onNavigate("landing")}
                className={`px-6 py-3.5 rounded-full ${isLight ? "bg-neutral-100 hover:bg-neutral-200 border-neutral-300 text-neutral-900" : "bg-white/10 hover:bg-white/20 border-white/15 text-white"} border font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer inline-flex items-center gap-2`}
              >
                <span>{t.backBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* ---------------- 1. CORE ROLE & MISSION SECTION ---------------- */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className={`text-2xl sm:text-3xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
              {t.coreRoleHeading}
            </h2>
            <p className={`text-sm ${isLight ? "text-neutral-600" : "text-white/60"} font-light leading-relaxed`}>
              {t.coreRoleDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreRoles.map((role, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border transition-all duration-300 space-y-4 group ${
                  isLight
                    ? "bg-white border-neutral-200 text-neutral-900 shadow-sm hover:border-black/30 hover:shadow-md"
                    : "glass-card border-white/10 bg-black/40 hover:border-purple-500/40 hover:shadow-[0_0_25px_rgba(168,85,247,0.12)]"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
                  isLight ? "bg-neutral-100 border border-neutral-200 text-neutral-900" : "bg-white/5 border border-white/10"
                }`}>
                  {role.icon}
                </div>
                <h3 className={`text-base font-display font-bold ${isLight ? "text-neutral-950" : "text-white group-hover:text-amber-200"} transition-colors`}>
                  {role.title}
                </h3>
                <p className={`text-xs ${isLight ? "text-neutral-600" : "text-white/60"} font-sans font-light leading-relaxed`}>
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- 2. INTERACTIVE EARNINGS & VALUE CALCULATOR ---------------- */}
        <div className={`${isLight ? "bg-white border-neutral-200 shadow-xl" : "glass-card border-amber-500/30 bg-[#0e071a] shadow-2xl"} rounded-3xl border p-8 sm:p-10 relative overflow-hidden`}>
          {!isLight && (
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
          )}
          
          <div className="max-w-4xl mx-auto space-y-10 relative z-10">
            <div className="text-center space-y-2">
              <span className={`px-3 py-1 rounded-full ${isLight ? "bg-neutral-100 border-neutral-300 text-neutral-900" : "bg-amber-400/10 border-amber-400/30 text-amber-300"} border font-mono text-[10px] font-bold uppercase tracking-widest`}>
                Interactive ROI Tool
              </span>
              <h2 className={`text-2xl sm:text-3xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
                {t.calculatorTitle}
              </h2>
              <p className={`text-xs sm:text-sm ${isLight ? "text-neutral-600" : "text-white/60"} font-light`}>
                {t.calculatorSubtitle}
              </p>
            </div>

            {/* Slider Control */}
            <div className={`space-y-4 ${isLight ? "bg-neutral-50 border-neutral-200" : "bg-white/5 border-white/10"} p-6 rounded-2xl border`}>
              <div className="flex items-center justify-between">
                <label className={`text-sm font-medium ${isLight ? "text-neutral-900 font-semibold" : "text-white/90"}`}>
                  {t.clientsReferredLabel}
                </label>
                <span className={`font-mono text-xl font-bold ${isLight ? "bg-black text-white border-black" : "text-amber-300 bg-amber-950/60 border-amber-500/40"} px-3 py-1 rounded-lg border`}>
                  {clientCount} Clients
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={150}
                value={clientCount}
                onChange={(e) => setClientCount(Number(e.target.value))}
                className={`w-full h-2 ${isLight ? "bg-neutral-200 accent-black" : "bg-white/20 accent-amber-400"} rounded-lg appearance-none cursor-pointer`}
              />
              <div className={`flex justify-between text-[10px] font-mono ${isLight ? "text-neutral-600 font-medium" : "text-white/40"}`}>
                <span>1 Client (Silver: 22% / 33%)</span>
                <span>From 10+ to 50 Clients (Gold: 27% / 37%)</span>
                <span>50+ Clients (Platinum: 50% / 60%)</span>
              </div>
            </div>

            {/* Calculated Result Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Unlocked Tier */}
              <div className={`p-6 rounded-2xl ${isLight ? "bg-white border-neutral-200 shadow-sm" : "bg-black/60 border-white/10"} border space-y-2`}>
                <span className={`text-[11px] font-mono ${isLight ? "text-neutral-600 font-semibold" : "text-white/40"} uppercase block`}>
                  {t.tierUnlockedLabel}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">
                    {currentTier === "platinum" ? "👑" : currentTier === "gold" ? "🥇" : "🥉"}
                  </span>
                  <span className={`text-lg font-display font-bold ${isLight ? "text-neutral-950" : "text-amber-300"}`}>
                    {tiersData[currentTier].name}
                  </span>
                </div>
                <div className={`flex flex-col gap-0.5 pt-1 text-xs font-mono ${isLight ? "text-neutral-700" : "text-white/60"}`}>
                  <span className={`${isLight ? "text-emerald-700" : "text-emerald-400"} font-bold`}>{tiersData[currentTier].b2cRate} (B2C)</span>
                  <span className={`${isLight ? "text-neutral-900" : "text-purple-300"} font-bold`}>{tiersData[currentTier].b2bRate} (B2B)</span>
                </div>
              </div>

              {/* Monthly Estimated Payout */}
              <div className={`p-6 rounded-2xl ${isLight ? "bg-neutral-950 text-white border-neutral-800 shadow-lg" : "bg-amber-950/30 border-amber-400/40"} border space-y-2 relative overflow-hidden`}>
                <span className={`text-[11px] font-mono ${isLight ? "text-neutral-300 font-semibold" : "text-amber-300/80"} uppercase block`}>
                  {t.estimatedMonthlyRevenue}
                </span>
                <div className={`font-mono text-3xl sm:text-4xl font-black ${isLight ? "text-white" : "text-amber-300"}`}>
                  {estimatedEarnings.toLocaleString()} {currencySymbol}
                </div>
                <p className={`text-[11px] ${isLight ? "text-neutral-300" : "text-white/50"}`}>
                  *Projected on B2C client baseline at {(commissionRate * 100).toFixed(0)}% revenue share tier (Excludes B2B bonuses)
                </p>
              </div>

              {/* High-Tier Perks Unlocked */}
              <div className={`p-6 rounded-2xl ${isLight ? "bg-white border-neutral-200 shadow-sm" : "bg-black/60 border-white/10"} border space-y-2`}>
                <span className={`text-[11px] font-mono ${isLight ? "text-neutral-600 font-semibold" : "text-white/40"} uppercase block`}>
                  Signature Privileges
                </span>
                <ul className="space-y-1.5 text-xs">
                  <li className={`flex items-center gap-1.5 ${isLight ? "text-emerald-700 font-medium" : "text-emerald-400"}`}>
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Instant Direct Payouts</span>
                  </li>
                  <li className={`flex items-center gap-1.5 ${isLight ? "text-neutral-800 font-medium" : "text-emerald-400"}`}>
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isLight ? "text-emerald-700" : ""}`} />
                    <span>
                      {currentTier === "platinum"
                        ? "VIP Fashion Week Invitations"
                        : currentTier === "gold"
                        ? "Custom 3D Digital Avatar"
                        : "Ambassador Tracking Link"}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- 3. TIERED GROWTH ARCHITECTURE & PRIVILEGES (STRICTLY INFORMATIONAL) ---------------- */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className={`text-2xl sm:text-3xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
              {t.perksTitle}
            </h2>
            <p className={`text-sm ${isLight ? "text-neutral-600" : "text-white/60"} font-light leading-relaxed`}>
              {t.perksSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {(["silver", "gold", "platinum"] as const).map((tierKey) => {
              const tier = tiersData[tierKey];
              const isSelected = selectedTier === tierKey;
              return (
                <div
                  key={tierKey}
                  onClick={() => setSelectedTier(tierKey)}
                  className={`rounded-3xl p-7 border transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                    isLight
                      ? tierKey === "platinum"
                        ? "bg-white border-neutral-900 ring-2 ring-neutral-900 shadow-xl"
                        : isSelected
                        ? "bg-purple-50/40 border-neutral-800 shadow-md"
                        : "bg-white border-neutral-200 hover:border-neutral-400 shadow-sm"
                      : tierKey === "platinum"
                      ? "border-amber-400/80 bg-[#160b24] ring-1 ring-amber-400/50 shadow-[0_0_35px_rgba(251,191,36,0.18)]"
                      : isSelected
                      ? "border-purple-400/70 bg-purple-950/40"
                      : "border-white/10 bg-black/40 hover:border-white/20"
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                        isLight ? "border-neutral-200 bg-neutral-100 text-neutral-900" : "border-white/10 bg-white/5 text-white"
                      }`}>
                        {tier.badge}
                      </span>
                      <span className={`text-xs font-mono font-bold ${isLight ? "text-neutral-600" : "text-amber-300/80"}`}>{tier.target}</span>
                    </div>

                    <div>
                      <h3 className={`text-2xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"} mb-1`}>
                        {tier.name}
                      </h3>
                      <div className="flex items-center gap-2 pt-1">
                        <span className={`px-2.5 py-1 rounded-md border font-mono font-bold text-xs ${
                          isLight ? "bg-black text-white border-black" : "bg-amber-400/10 border-amber-400/30 text-amber-300"
                        }`}>
                          {tier.b2cRate}
                        </span>
                        <span className={`px-2.5 py-1 rounded-md border font-mono font-bold text-xs ${
                          isLight ? "bg-neutral-100 text-neutral-900 border-neutral-300" : "bg-purple-400/10 border-purple-400/30 text-purple-300"
                        }`}>
                          {tier.b2bRate}
                        </span>
                      </div>
                    </div>

                    {/* Perks list */}
                    <div className={`space-y-3 pt-4 border-t ${isLight ? "border-neutral-200" : "border-white/10"}`}>
                      {tier.perks.map((perk, pIdx) => (
                        <div key={pIdx} className={`flex items-start gap-2.5 text-xs ${isLight ? "text-neutral-700" : "text-white/80"}`}>
                          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? "text-neutral-900" : "text-amber-400"}`} />
                          <span className="font-light leading-relaxed">{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Informational Status Footer (No Join CTA) */}
                  <div className={`pt-6 mt-6 border-t ${isLight ? "border-neutral-200 text-neutral-500" : "border-white/10 text-white/40"} flex items-center justify-between text-[11px] font-mono`}>
                    <span className={`flex items-center gap-1.5 ${isLight ? "text-emerald-700 font-medium" : "text-emerald-400"}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Privilege Tier Verified
                    </span>
                    <span>{tier.target}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------------- 4. ROADMAP SECTION ---------------- */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className={`text-2xl sm:text-3xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
              {t.roadmapTitle}
            </h2>
            <p className={`text-sm ${isLight ? "text-neutral-600" : "text-white/60"} font-light leading-relaxed`}>
              {t.roadmapSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roadmapSteps.map((step, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border space-y-3 relative group transition-all ${
                  isLight
                    ? "bg-white border-neutral-200 text-neutral-900 shadow-sm hover:border-black/30"
                    : "bg-white/[0.03] border-white/10 hover:border-purple-400/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-bold ${isLight ? "text-neutral-900" : "text-amber-400"}`}>
                    {step.phase}
                  </span>
                  <div className={`p-2 rounded-lg ${isLight ? "bg-neutral-100 border border-neutral-200 text-neutral-900" : "bg-white/5 border border-white/10"}`}>
                    {step.icon}
                  </div>
                </div>
                <h4 className={`text-base font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
                  {step.title}
                </h4>
                <p className={`text-xs ${isLight ? "text-neutral-600" : "text-white/60"} font-light leading-relaxed font-sans`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- 5. INVITATION & WAITLIST CTA BANNER ---------------- */}
        <div className={`p-10 rounded-3xl border text-center space-y-6 shadow-2xl relative overflow-hidden ${
          isLight ? "bg-neutral-50 border-neutral-200 text-neutral-950 shadow-xl" : "bg-[#140b22] border-purple-500/40 text-white"
        }`}>
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto ${
            isLight ? "bg-neutral-200 border-neutral-300 text-neutral-900" : "bg-amber-400/10 border-amber-400/30 text-amber-300"
          }`}>
            <Award className="w-7 h-7" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h3 className={`text-2xl sm:text-3xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
              Ready to Represent Maison Chromora?
            </h3>
            <p className={`text-xs sm:text-sm ${isLight ? "text-neutral-600" : "text-purple-200/80"} font-light leading-relaxed`}>
              Join the priority waiting list for upcoming ambassador intake cohorts reviewed by our Paris & Tunis curation desk.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full sm:w-auto px-8 py-3.5 rounded-full ${
                isLight
                  ? "bg-black hover:bg-neutral-800 text-white shadow-md"
                  : "bg-amber-400 hover:bg-amber-300 text-black shadow-[0_0_25px_rgba(251,191,36,0.25)]"
              } font-bold font-display text-xs uppercase tracking-widest transition-all cursor-pointer inline-flex items-center justify-center gap-2`}
              id="btn-ambassador-banner-waitlist"
            >
              <span>{t.waitlistBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => onNavigate("landing")}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-full ${isLight ? "bg-neutral-200 hover:bg-neutral-300 text-neutral-900" : "bg-white/10 hover:bg-white/20 text-white"} font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer`}
            >
              {t.backBtn}
            </button>
          </div>
        </div>

      </motion.div>

      {/* ---------------- INTERACTIVE APPLICATION MODAL ---------------- */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className={`w-full max-w-lg rounded-3xl border p-8 shadow-2xl relative ${
            isLight ? "bg-white border-neutral-200 text-neutral-950" : "glass-card border-purple-500/40 bg-gradient-to-b from-[#190d2e] to-[#0a0512]"
          }`}>
            <button
              onClick={() => setApplyModalOpen(false)}
              className={`absolute top-6 right-6 ${isLight ? "text-neutral-400 hover:text-black" : "text-white/50 hover:text-white"} text-lg font-bold cursor-pointer`}
            >
              ✕
            </button>

            {applySubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className={`w-16 h-16 rounded-full ${isLight ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "bg-emerald-500/20 border-emerald-400 text-emerald-400"} border flex items-center justify-center mx-auto`}>
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className={`text-2xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
                  Application Received!
                </h3>
                <p className={`text-sm ${isLight ? "text-neutral-600" : "text-white/70"} font-light max-w-sm mx-auto`}>
                  Thank you, <span className={`${isLight ? "text-neutral-950 font-bold" : "text-amber-300 font-bold"}`}>{applyForm.name || "Creator"}</span>. Our ambassador curation desk will review your profile and email your onboarding credentials shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="text-center space-y-1 mb-6">
                  <span className={`${isLight ? "text-neutral-900 bg-neutral-100 border-neutral-300" : "text-amber-300 bg-amber-400/10 border-amber-400/30"} border px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-widest inline-block`}>
                    Maison Chromora Program
                  </span>
                  <h3 className={`text-2xl font-display font-bold ${isLight ? "text-neutral-950" : "text-white"}`}>
                    Apply as an Ambassador
                  </h3>
                  <p className={`text-xs ${isLight ? "text-neutral-600" : "text-white/60"} font-light`}>
                    Join our premier digital haute-couture creator network.
                  </p>
                </div>

                <div>
                  <label className={`text-xs font-mono ${isLight ? "text-neutral-700 font-semibold" : "text-white/70"} block mb-1`}>Full Name *</label>
                  <input
                    type="text"
                    required
                    value={applyForm.name}
                    onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
                    placeholder="e.g. Yassine Mansour"
                    className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-none ${
                      isLight
                        ? "bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-black"
                        : "bg-white/5 border-white/15 text-white placeholder-white/30 focus:border-amber-400"
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-mono ${isLight ? "text-neutral-700 font-semibold" : "text-white/70"} block mb-1`}>Email Address *</label>
                  <input
                    type="email"
                    required
                    value={applyForm.email}
                    onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                    placeholder="e.g. creator@example.com"
                    className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-none ${
                      isLight
                        ? "bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-black"
                        : "bg-white/5 border-white/15 text-white placeholder-white/30 focus:border-amber-400"
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`text-xs font-mono ${isLight ? "text-neutral-700 font-semibold" : "text-white/70"} block mb-1`}>Instagram Handle</label>
                    <input
                      type="text"
                      value={applyForm.instagram}
                      onChange={(e) => setApplyForm({ ...applyForm, instagram: e.target.value })}
                      placeholder="@handle"
                      className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-none ${
                        isLight
                          ? "bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-black"
                          : "bg-white/5 border-white/15 text-white placeholder-white/30 focus:border-amber-400"
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`text-xs font-mono ${isLight ? "text-neutral-700 font-semibold" : "text-white/70"} block mb-1`}>Audience Reach</label>
                    <select
                      value={applyForm.followers}
                      onChange={(e) => setApplyForm({ ...applyForm, followers: e.target.value })}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs focus:outline-none ${
                        isLight
                          ? "bg-neutral-50 border-neutral-300 text-neutral-900 focus:border-black"
                          : "bg-neutral-900 border-white/15 text-white focus:border-amber-400"
                      }`}
                    >
                      <option value="1k-10k">1K - 10K Followers</option>
                      <option value="10k-50k">10K - 50K Followers</option>
                      <option value="50k-200k">50K - 200K Followers</option>
                      <option value="200k+">200K+ Followers</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`text-xs font-mono ${isLight ? "text-neutral-700 font-semibold" : "text-white/70"} block mb-1`}>Short Bio / Fashion Focus</label>
                  <textarea
                    rows={2}
                    value={applyForm.bio}
                    onChange={(e) => setApplyForm({ ...applyForm, bio: e.target.value })}
                    placeholder="Tell us about your styling aesthetics or current fashion projects..."
                    className={`w-full px-4 py-2 rounded-xl border text-xs placeholder-white/30 focus:outline-none resize-none ${
                      isLight
                        ? "bg-neutral-50 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-black"
                        : "bg-white/5 border-white/15 text-white placeholder-white/30 focus:border-amber-400"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 rounded-xl ${
                    isLight
                      ? "bg-black hover:bg-neutral-800 text-white shadow-md"
                      : "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 text-black shadow-lg"
                  } font-bold font-display text-xs uppercase tracking-widest transition-all cursor-pointer mt-2 flex items-center justify-center gap-2`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Ambassador Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
