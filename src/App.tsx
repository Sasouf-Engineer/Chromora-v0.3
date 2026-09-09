import React, { useState, useEffect, useRef } from "react";
import { Sparkles, HelpCircle, Landmark, Globe, Coins, ShieldCheck, User, Mail, ChevronRight, MessageSquare, Award, ArrowUp, Shield, Scale, Moon, Sun } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import AtelierWorkspace from "./components/AtelierWorkspace";
import AuthModal from "./components/AuthModal";
import CommunityFeed from "./components/CommunityFeed";
import BrandAmbassadors from "./components/BrandAmbassadors";
import PricingSection from "./components/PricingSection";
import FloatingToolsCards from "./components/FloatingToolsCards";
import LegalTermsModal from "./components/LegalTermsModal";
import FashionLoadingScreen from "./components/FashionLoadingScreen";
import AmbassadorTransitionOverlay from "./components/AmbassadorTransitionOverlay";
import { UserProfile, StyledLook, CommunityLook } from "./types";

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currency, setCurrency] = useState<"TND" | "USD" | "EUR">("TND");
  const [language, setLanguage] = useState<"en" | "fr" | "ar">("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeTab, setActiveTab] = useState("landing");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"login" | "signup">("login");
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isAmbassadorTransitioning, setIsAmbassadorTransitioning] = useState(false);

  // Scroll to top button visibility controller
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Browser tab title synchronizer (Default: Chromora - Home, Brand Ambassadors: Chromora - Brand Ambassadors)
  useEffect(() => {
    if (activeTab === "ambassadors") {
      document.title = "Chromora - Brand Ambassadors";
    } else {
      document.title = "Chromora - Home";
    }
  }, [activeTab]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Private Saved Wardrobe & Community Published Looks (synced via localStorage)
  const [savedLooks, setSavedLooks] = useState<StyledLook[]>([]);
  const [publishedLooks, setPublishedLooks] = useState<CommunityLook[]>([]);

  // Refs for the lag-free custom cursor glow
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // Load state on mount
  useEffect(() => {
    const cachedLang = localStorage.getItem("chromora_user_lang");
    if (cachedLang === "en" || cachedLang === "fr" || cachedLang === "ar") {
      setLanguage(cachedLang);
    }

    const cachedUser = localStorage.getItem("chromora_user_profile");
    if (cachedUser) {
      const parsed = JSON.parse(cachedUser);
      setUser(parsed);
      if (!cachedLang && parsed.language) {
        setLanguage(parsed.language);
      }
      setCurrency(parsed.currency || "TND");
    }

    const cachedWardrobe = localStorage.getItem("chromora_private_wardrobe");
    if (cachedWardrobe) {
      setSavedLooks(JSON.parse(cachedWardrobe));
    }

    const cachedCommunity = localStorage.getItem("chromora_community_looks");
    if (cachedCommunity) {
      setPublishedLooks(JSON.parse(cachedCommunity));
    }

    // Always ensure dark mode is the default when opening the page
    try {
      localStorage.removeItem("chromora_theme");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleLanguageChange = (newLang: "en" | "fr" | "ar") => {
    setLanguage(newLang);
    localStorage.setItem("chromora_user_lang", newLang);
  };

  const handleThemeChange = (newTheme: "dark" | "light") => {
    setTheme(newTheme);
    try {
      sessionStorage.setItem("chromora_theme", newTheme);
    } catch {
      // Ignore storage errors
    }
  };

  // Synchronize theme class on root html document
  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("theme-light");
      document.documentElement.classList.remove("theme-dark");
      document.body.classList.add("theme-light");
      document.body.classList.remove("theme-dark");
    } else {
      document.documentElement.classList.add("theme-dark");
      document.documentElement.classList.remove("theme-light");
      document.body.classList.add("theme-dark");
      document.body.classList.remove("theme-light");
    }
  }, [theme]);

  // Track cursor movement precisely without triggering React re-renders
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (ringRef.current && dotRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Sync wardrobe looks to local storage
  const handleSaveLook = (look: StyledLook) => {
    const updated = [look, ...savedLooks];
    setSavedLooks(updated);
    localStorage.setItem("chromora_private_wardrobe", JSON.stringify(updated));
  };

  // Publish wardrobe looks to community feed
  const handlePublishLook = (look: StyledLook) => {
    const dynamicLook: CommunityLook = {
      id: `published_${Date.now()}`,
      authorName: user?.fullName || "Bespoke Stylist",
      authorPic: undefined,
      title: look.title,
      occasion: look.occasion,
      imageUrl: look.imageUrl,
      likes: 0,
      hasLiked: false,
      designerNotes: look.designerNotes,
      palette: look.palette,
    };
    const updated = [dynamicLook, ...publishedLooks];
    setPublishedLooks(updated);
    localStorage.setItem("chromora_community_looks", JSON.stringify(updated));
  };

  // Like look from community board
  const handleLikeLook = (lookId: string) => {
    const updated = publishedLooks.map((look) => {
      if (look.id === lookId) {
        const hasLiked = !look.hasLiked;
        return {
          ...look,
          hasLiked,
          likes: hasLiked ? look.likes + 1 : look.likes - 1,
        };
      }
      return look;
    });
    setPublishedLooks(updated);
    localStorage.setItem("chromora_community_looks", JSON.stringify(updated));
  };

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    setLanguage(profile.language);
    setCurrency(profile.currency);
    localStorage.setItem("chromora_user_profile", JSON.stringify(profile));
    setActiveTab("landing"); // Return to Home Page upon submission/login
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("chromora_user_profile");
    setActiveTab("landing");
  };

  // Elegant card spotlight gold mouse position binders
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
  };

  // Navigation controller supporting smooth-scrolling drapes
  const handleNavigate = (section: string) => {
    if (section === "brandPortal" || section === "brand-portal" || section === "b2b" || section === "brand_portal") {
      window.open("https://docs.google.com/forms/d/e/1FAIpQLSdIkQyUCjD14JyAejHeftTbDns7SV0YALAU-8Rqy0nulPEG0w/viewform?usp=header", "_blank", "noopener,noreferrer");
    } else if (section === "waitingList" || section === "waitlist" || section === "waiting-list") {
      window.open("https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header", "_blank", "noopener,noreferrer");
    } else if (section === "community") {
      setActiveTab("community");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (section === "ambassadors" || section === "be-brand-ambassador" || section === "brand-ambassadors") {
      setIsAmbassadorTransitioning(true);
    } else if (section === "landing") {
      setActiveTab("landing");
      document.title = "Chromora - Home";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setActiveTab("landing");
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };


  const getPlanPrice = (plan: "basic" | "pro" | "enterprise") => {
    if (plan === "basic") {
      if (currency === "USD") return { value: "50", unit: "USD" };
      if (currency === "EUR") return { value: "45", unit: "EUR" };
      return { value: "150", unit: "TND" };
    }
    if (plan === "pro") {
      if (currency === "USD") return { value: "150", unit: "USD" };
      if (currency === "EUR") return { value: "140", unit: "EUR" };
      return { value: "450", unit: "TND" };
    }
    // Enterprise
    if (currency === "USD") return { value: "500", unit: "USD" };
    if (currency === "EUR") return { value: "460", unit: "EUR" };
    return { value: "1500", unit: "TND" };
  };

  const isRtl = language === "ar";

  const t = {
    en: {
      collectionTitle: "Four Services. One Atelier.",
      collectionDesc: "Every tool a private stylist would offer — rendered in seconds, on you.",
      fitTitle: "From Photograph to Wardrobe",
      fitDesc: "The user journey, told as a private fitting session.",
      houseTitle: "Why Chromora?",
      houseDesc: "Real differentiators of the Maison standard.",
      pricingTitle: "Take Your Place in the House",
      pricingDesc: "Three membership tiers matching your boutique demands.",
      testimonialsTitle: "What Our Clients Say",
      testimonialsDesc: "Editorial pull quotes from our partner creative directors.",
      buyPlan: "Choose Plan",
      contactUs: "Contact Us",
      invitationTitle: "Your atelier awaits.",
      invitationDesc: "One photograph is all it takes. Step inside, name the occasion, and let the house dress you.",
      enterBtn: "Enter Chromora",
      rights: "© 2026 Chromora S.A.R.L. All rights reserved.",
      baseDesc: "Based in Tunisia, Innovating for the World.",
      communityTab: " Runway Submissions",
    },
    fr: {
      collectionTitle: "Quatre Services. Un Atelier.",
      collectionDesc: "Tous les outils qu'un styliste privé pourrait vous proposer — générés en quelques secondes.",
      fitTitle: "Du Portrait à votre Garde-robe",
      fitDesc: "Le parcours créatif, raconté comme une séance d'essayage privée.",
      houseTitle: "Pourquoi Chromora ?",
      houseDesc: "Les atouts et innovations uniques de la Maison.",
      pricingTitle: "Prenez Place au Sein de la Maison",
      pricingDesc: "Trois niveaux de partenariat adaptés aux besoins des marques.",
      testimonialsTitle: "Les Voix de la Maison",
      testimonialsDesc: "Témoignages et citations de directeurs artistiques partenaires.",
      buyPlan: "Choisir cette offre",
      contactUs: "Nous Contacter",
      invitationTitle: "Votre atelier vous attend.",
      invitationDesc: "Un simple portrait suffit. Entrez, précisez l'occasion, et laissez la Maison vous habiller.",
      enterBtn: "Entrer dans Chromora",
      rights: "© 2026 Chromora S.A.R.L. Tous droits réservés.",
      baseDesc: "Basé en Tunisie, Innovateur pour le Monde.",
      communityTab: " Défilé de Mode",
    },
    ar: {
      collectionTitle: "أربعة خدمات. أتيليه واحد.",
      collectionDesc: "كل ما يقدّمه منسق الأزياء الشخصي الخاص بكِ — يُصمم في ثوانٍ معدودة.",
      fitTitle: "من الصورة الشخصية إلى خزانة الملابس",
      fitDesc: "رحلتكِ الجمالية الفريدة، تروى كجلسة قياس حصرية.",
      houseTitle: "لماذا دار كرومورا؟",
      houseDesc: "مزايا وخصائص استثنائية تنفرد بها الدار.",
      pricingTitle: "احجز مكانك في أرقى دور الأزياء",
      pricingDesc: "ثلاثة مستويات للعضوية تتناسب تماماً مع طموحاتكِ وتصميماتكِ.",
      testimonialsTitle: "أصداء الدار الإيجابية",
      testimonialsDesc: "اقتباسات وشهادات من المدراء الإبداعيين الشركاء.",
      buyPlan: "اختيار الباقة",
      contactUs: "اتصل بنا",
      invitationTitle: "أتيليه التصميم في انتظاركِ.",
      invitationDesc: "صورة واحدة فقط هي كل ما نطلبه. ادخلي الأتيليه، حددي مناسبتكِ، ودعي الدار تختار لكِ أفخر الأثواب.",
      enterBtn: "دخول كرومورا",
      rights: "© 2026 كرومورا. جميع الحقوق محفوظة.",
      baseDesc: "تأسست في تونس، لنبتكر من أجل العالم.",
      communityTab: " منصة المجتمع",
    },
  }[language];

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`relative min-h-screen overflow-x-hidden font-ui transition-colors duration-300 ${
        theme === "light"
          ? "theme-light bg-[#fbfaf8] text-[#160a2c] selection:bg-purple-200 selection:text-purple-950"
          : "theme-dark bg-[#0b0114] text-ivory selection:bg-champagne selection:text-void"
      }`}
      id="chromora-root-layout"
    >
      {/* Fashion Couture Initial Loading Screen (3 seconds) */}
      {isLoading && (
        <FashionLoadingScreen
          durationMs={3000}
          onComplete={() => setIsLoading(false)}
          theme={theme}
        />
      )}

      {/* Special Haute Couture Animation Transition when exploring Brand Ambassadors System */}
      <AmbassadorTransitionOverlay
        isActive={isAmbassadorTransitioning}
        onMidpoint={() => {
          setActiveTab("ambassadors");
          document.title = "Chromora - Brand Ambassadors";
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
        onComplete={() => {
          setIsAmbassadorTransitioning(false);
        }}
        theme={theme}
        language={language}
      />

      {/* Immersive Film Grain Overlay */}
      <div className="grain-overlay" />

      {/* Lag-free Companion Custom Cursor Glow */}
      <div ref={ringRef} className="cursor-glow-ring" id="custom-cursor-ring" />
      <div ref={dotRef} className="cursor-glow-dot" id="custom-cursor-dot" />

      {/* AURA BACKGROUND - Slow-moving, panning radial gradients */}
      <div className="aura-bg" />

      {/* FLOATING GRADIENT BLOBS - Blurry, breathing purple orbs */}
      <div className={`blob w-[500px] h-[500px] ${theme === "light" ? "bg-purple-200/40" : "bg-[#4c1d95]/30"} -top-20 -left-20`} />
      <div className={`blob w-[400px] h-[400px] ${theme === "light" ? "bg-violet-200/35" : "bg-[#7c3aed]/20"} bottom-10 right-0`} style={{ animationDelay: "-5s" }} />

      {/* MOVING GRID LINES - Seamless sliding grid with a soft mask */}
      <div className="moving-lines" />

      {/* Global Navbar */}
      <Navbar
        user={user}
        onLogout={handleLogout}
        onOpenAuth={(mode) => {
          if (mode === "signup") {
            window.open("https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header", "_blank", "noopener,noreferrer");
          } else {
            setAuthModalMode("login");
            setAuthModalOpen(true);
          }
        }}
        onNavigate={handleNavigate}
        activeTab={activeTab}
        language={language}
        onLanguageChange={handleLanguageChange}
        theme={theme}
        onThemeChange={handleThemeChange}
      />

      {/* VIEW RENDER CONTROLLER */}
      {activeTab === "workspace" ? (
        <AtelierWorkspace
          user={user}
          currency={currency}
          language={language}
          theme={theme}
          onNavigate={handleNavigate}
        />
      ) : activeTab === "community" ? (
        <CommunityFeed
          publishedLooks={publishedLooks}
          onLikeLook={handleLikeLook}
          language={language}
        />
      ) : activeTab === "ambassadors" ? (
        <BrandAmbassadors
          user={user}
          language={language}
          currency={currency}
          theme={theme}
          onNavigate={handleNavigate}
        />
      ) : (
        /* LANDING PAGE */
        <main>
          {/* Hero segment (Section 1) */}
          <Hero
            onEnterAtelier={() => handleNavigate("workspace")}
            language={language}
          />

          {/* 3D Floating AI Tools (Directly under Hero before Services) */}
          <FloatingToolsCards
            language={language}
            theme={theme}
            onSelectTool={(toolId) => {
              const servicesElement = document.getElementById("services");
              if (servicesElement) {
                servicesElement.scrollIntoView({ behavior: "smooth" });
              }
            }}
          />

          <div className="seam-divider" />

          {/* AI Tools & Intelligent Fashion Services (Section 2) */}
          <ServicesSection language={language} theme={theme} onNavigate={handleNavigate} />

          <div className="seam-divider" />

          {/* How It Works Section */}
          <section id="fitting" className="py-20 px-6 max-w-7xl mx-auto relative">
            <span className="section-watermark" aria-hidden="true">FITTING</span>
            <div className="relative z-10">
              <div className="text-center mb-16">
                <span className="eyebrow-center">The Fitting</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 section-title" id="fitting-section-title">
                  {t.fitTitle}
                </h2>
                <p className="text-white/60 text-sm max-w-md mx-auto">{t.fitDesc}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                <div className="text-center group">
                  <div className="fitting-numeral">I</div>
                  <h3 className="text-xl font-display font-semibold text-white mb-2">Arrive</h3>
                  <p className="text-white/60 text-xs leading-relaxed font-sans font-light">
                    {language === "ar"
                      ? "سجلي حسابكِ لتفتح لكِ بوابات الأتيليه الافتراضي الفاخر بثلاث لغات وتنسيقات حصرية."
                      : language === "fr"
                      ? "Créez votre profil de couture et accédez instantanément à l'Atelier en français, anglais ou arabe."
                      : "Create your account and your private atelier opens — in English, French, or Arabic."}
                  </p>
                </div>

                <div className="text-center group">
                  <div className="fitting-numeral">II</div>
                  <h3 className="text-xl font-display font-semibold text-white mb-2">Present</h3>
                  <p className="text-white/60 text-xs leading-relaxed font-sans font-light">
                    {language === "ar"
                      ? "صورة واحدة فقط هي كل ما نطلبه منكِ لبدء القياس والتركيب دون مواعيد أو انتظار."
                      : language === "fr"
                      ? "Un simple portrait suffit. Pas besoin de mesures complexes ni de cabines d'attente."
                      : "One photograph is all we ask. No measurements, no appointments, and no waiting room."}
                  </p>
                </div>

                <div className="text-center group">
                  <div className="fitting-numeral">III</div>
                  <h3 className="text-xl font-display font-semibold text-white mb-2">Be Styled</h3>
                  <p className="text-white/60 text-xs leading-relaxed font-sans font-light">
                    {language === "ar"
                      ? "يقوم الذكاء الاصطناعي بتحليل الأبعاد والمناسبة لتصميم القطع المذهلة المتناسقة."
                      : language === "fr"
                      ? "L'IA analyse l'occasion, vos proportions et conçoit un drapé idéal pour vous sublimer."
                      : "The AI reads the occasion, your palette, and your proportions — then composes the look."}
                  </p>
                </div>

                <div className="text-center group">
                  <div className="fitting-numeral">IV</div>
                  <h3 className="text-xl font-display font-semibold text-white mb-2">Keep It</h3>
                  <p className="text-white/60 text-xs leading-relaxed font-sans font-light">
                    {language === "ar"
                      ? "احفظي تصميمكِ في خزانتكِ، انشريه في مجتمع الدار أو اطلبيه فوراً من العلامات الشريكة."
                      : language === "fr"
                      ? "Enregistrez votre silhouette, partagez-la avec la Maison ou commandez les pièces."
                      : "Save it to your wardrobe, publish it to the house community, or buy every piece in one gesture."}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="seam-divider" />

          {/* Why Chromora Section */}
          <section id="house" className="py-20 px-6 max-w-7xl mx-auto relative">
            <span className="section-watermark" aria-hidden="true">MAISON</span>
            <div className="relative z-10">
              <div className="text-center mb-16">
                <span className="eyebrow-center">The House Standard</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 section-title" id="house-section-title">
                  {t.houseTitle}
                </h2>
                <p className="text-white/60 text-sm max-w-md mx-auto">{t.houseDesc}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                <div
                  onMouseMove={handleCardMouseMove}
                  className="glass-card p-6 rounded-2xl cursor-default"
                >
                  <h3 className="text-lg font-display font-medium text-white mb-2">Real Inventory</h3>
                  <p className="text-white/60 text-xs font-sans leading-relaxed font-light">
                    {language === "ar"
                      ? "كل قطعة نقترحها هي تصميم حقيقي متوفر لدى دور الأزياء العالمية الشريكة بالاسم والمقاس والمخزون الفعلي."
                      : language === "fr"
                      ? "Chaque tenue conseillée provient d'une marque partenaire réelle, avec nom, couleur, prix et stock réels."
                      : "Every Shop the Look piece is a live item from a partner brand — real name, real color, real price, real stock. Never an invention."}
                  </p>
                </div>

                <div
                  onMouseMove={handleCardMouseMove}
                  className="glass-card p-6 rounded-2xl cursor-default"
                >
                  <h3 className="text-lg font-display font-medium text-white mb-2">Composed for You</h3>
                  <p className="text-white/60 text-xs font-sans leading-relaxed font-light">
                    {language === "ar"
                      ? "نحن لا نعرض قائمة مكررة، بل يُصمم التنسيق خصيصاً ليناسب صورتكِ ومزاج المناسبة كأخصائي أزياء شخصي."
                      : language === "fr"
                      ? "Chaque look est pensé pour vous et selon votre profil. Une silhouette sur mesure, loin des recommandations génériques."
                      : "Every look is styled against your photograph and your occasion. One outfit, chosen the way a stylist chooses — never a wall of options."}
                  </p>
                </div>

                <div
                  onMouseMove={handleCardMouseMove}
                  className="glass-card p-6 rounded-2xl cursor-default"
                >
                  <h3 className="text-lg font-display font-medium text-white mb-2">Three Languages</h3>
                  <p className="text-white/60 text-xs font-sans leading-relaxed font-light">
                    {language === "ar"
                      ? "خدمة خياطة متكاملة باللغات العربية والفرنسية والإنجليزية مع دعم كامل لاتجاهات النصوص والعملات المحلية."
                      : language === "fr"
                      ? "Une expérience fluide en français, anglais et arabe — avec prise en charge du RTL et conversion de devises."
                      : "Full service in English, French, and Arabic — right-to-left included — with live currency across USD, EUR, and TND."}
                  </p>
                </div>

                <div
                  onMouseMove={handleCardMouseMove}
                  className="glass-card p-6 rounded-2xl cursor-default"
                >
                  <h3 className="text-lg font-display font-medium text-white mb-2">A Community of Taste</h3>
                  <p className="text-white/60 text-xs font-sans leading-relaxed font-light">
                    {language === "ar"
                      ? "انشري تنسيقاتكِ، وشاركي آرائكِ الإبداعية في مجتمع الدار الراقي وشاركي في مسابقات التصميم الشهرية."
                      : language === "fr"
                      ? "Publiez vos designs, votez pour les créations de la Maison, et rejoignez un cercle d'esthètes passionnés."
                      : "Publish your looks, rate the house's work, enter the monthly contest, and build a following inside the maison."}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="seam-divider" />

          {/* Stats Factual Band */}
          <div className="stats-band text-center" id="landing-stats-band">
            <div className="stat-item">
              <span className="stat-value">1</span>
              <span className="stat-label">Photograph to begin</span>
            </div>
            <div className="stat-hairline" />
            <div className="stat-item">
              <span className="stat-value">3</span>
              <span className="stat-label">Languages, RTL included</span>
            </div>
            <div className="stat-hairline" />
            <div className="stat-item">
              <span className="stat-value">∞</span>
              <span className="stat-label">Looks to compose</span>
            </div>
            <div className="stat-hairline" />
            <div className="stat-item">
              <span className="stat-value">24/7</span>
              <span className="stat-label">The atelier never closes</span>
            </div>
          </div>

          <div className="seam-divider" />

          {/* Relocated Chromora Atelier Section */}
          <AtelierWorkspace
            user={user}
            currency={currency}
            language={language}
            theme={theme}
            onNavigate={handleNavigate}
          />

          <div className="seam-divider" />

          {/* Membership / Pricing Section */}
          <section id="pricing" className="py-20 px-6 max-w-7xl mx-auto relative">
            <span className="section-watermark" aria-hidden="true">MEMBERS</span>
            <div className="relative z-10">
              <div className="text-center mb-12">
                <span className="eyebrow-center">Membership</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 section-title" id="pricing-section-title">
                  {t.pricingTitle}
                </h2>
                <p className="text-lg text-white/60 max-w-xl mx-auto font-light mb-8">
                  {t.pricingDesc}
                </p>

                {/* Sleek Selection Controllers inside the Pricing Section */}
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12" id="pricing-switchers">
                  {/* Theme Mode Selector */}
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs select-none">
                    <span className="text-white/40 tracking-widest font-bold uppercase text-[10px]">
                      {language === "ar" ? "المظهر" : language === "fr" ? "Thème" : "Theme"}:
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleThemeChange("dark")}
                        className={`font-black tracking-wider transition-all duration-300 px-3 py-1 rounded-md text-[11px] cursor-pointer flex items-center gap-1.5 ${
                          theme === "dark" 
                            ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.15)]" 
                            : "text-white/45 hover:text-white border border-transparent"
                        }`}
                        id="footer-theme-dark"
                      >
                        <Moon className="w-3 h-3" />
                        <span>{language === "ar" ? "داكن" : language === "fr" ? "Sombre" : "Dark"}</span>
                      </button>
                      <button
                        onClick={() => handleThemeChange("light")}
                        className={`font-black tracking-wider transition-all duration-300 px-3 py-1 rounded-md text-[11px] cursor-pointer flex items-center gap-1.5 ${
                          theme === "light" 
                            ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.15)]" 
                            : "text-white/45 hover:text-white border border-transparent"
                        }`}
                        id="footer-theme-light"
                      >
                        <Sun className={`w-3 h-3 ${theme === "light" ? "text-neutral-900" : "text-amber-400"}`} />
                        <span>{language === "ar" ? "فاتح" : language === "fr" ? "Clair" : "Light"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Currency Selector */}
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs select-none">
                    <span className="text-white/40 tracking-widest font-bold uppercase text-[10px]">{language === "ar" ? "العملة" : language === "fr" ? "Devise" : "Currency"}:</span>
                    <div className="flex gap-2">
                      {(["TND", "USD", "EUR"] as const).map((curr) => (
                        <button
                          key={curr}
                          onClick={() => setCurrency(curr)}
                          className={`font-black tracking-wider transition-all duration-300 px-3 py-1 rounded-md text-[11px] cursor-pointer ${
                            currency === curr 
                              ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.15)]" 
                              : "text-white/45 hover:text-white border border-transparent"
                          }`}
                        >
                          {curr}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Language Selector */}
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs select-none">
                    <span className="text-white/40 tracking-widest font-bold uppercase text-[10px]">{language === "ar" ? "اللغة" : language === "fr" ? "Langue" : "Language"}:</span>
                    <div className="flex gap-2">
                      {(["en", "fr", "ar"] as const).map((lang) => (
                        <button
                          key={lang}
                          onClick={() => handleLanguageChange(lang)}
                          className={`font-black tracking-wider transition-all duration-300 px-3 py-1 rounded-md text-[11px] cursor-pointer uppercase ${
                            language === lang 
                              ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.15)]" 
                              : "text-white/45 hover:text-white border border-transparent"
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Interactive Tabbed Pricing Section */}
              <PricingSection
                currency={currency}
                language={language}
                theme={theme}
                onNavigate={handleNavigate}
                onEnterAtelier={() => handleNavigate("workspace")}
              />
            </div>
          </section>

          <div className="seam-divider" />

          {/* RELOCATED BRAND AMBASSADORS SECTION (DIRECTLY BELOW PRICING) */}
          <section 
            id="be-brand-ambassador" 
            className="py-20 px-6 max-w-7xl mx-auto relative overflow-hidden"
          >
            <span className="section-watermark" aria-hidden="true">AMBASSADORS</span>
            <div className="relative z-10 space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <span className="eyebrow-center">Elite Creator Partnership</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight section-title" id="ambassadors-section-title">
                  {language === "ar"
                    ? "نظام سفراء دار كرومورا"
                    : language === "fr"
                    ? "Le Système d'Ambassadeurs de Marque"
                    : "The Brand Ambassadors System"}
                </h2>
                <p className="text-base sm:text-lg text-white/70 font-light leading-relaxed">
                  {language === "ar"
                    ? "انضم إلى منظومة صناع المحتوى النخبوية. شارك في قيادة مستقبل الأزياء الافتراضية مع نسب عمولة تصل إلى 50% B2C و60% B2B، ومجسمات رقمية مخصصة، ودعوات حصرية لأسابيع الموضة العالمية."
                    : language === "fr"
                    ? "Rejoignez notre écosystème de créateurs d'élite. Participez à l'essor du stylisme virtuel avec jusqu'à 50% B2C et 60% B2B de commissions récurrentes, des avatars 3D sur-mesure et des invitations VIP aux Fashion Weeks."
                    : "Join our premier creator ecosystem. Lead the revolution in generative haute couture fitting while earning up to 50% B2C and 60% B2B recurring commissions, unlocking custom 3D digital avatars, and gaining VIP access to Paris & Milan fashion showcases."}
                </p>
              </div>

              {/* High-Level Tier Architecture Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                <div
                  onMouseMove={handleCardMouseMove}
                  className="glass-card p-6 rounded-2xl border border-purple-800/40 bg-purple-950/30 relative group space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🥉</span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-900/60 text-purple-200 border border-purple-700/40">
                      Tier 01 • Silver
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-purple-200">22% B2C | 33% B2B</h3>
                  <p className="text-white/60 text-xs font-light leading-relaxed">
                    Personalized affiliate code, 50 free virtual try-on generations per month, and creator kit access.
                  </p>
                  <div className="pt-2 flex items-center gap-1.5 text-[11px] text-purple-300 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    <span>Target: 1 - 10 Referred Clients</span>
                  </div>
                </div>

                <div
                  onMouseMove={handleCardMouseMove}
                  className="glass-card p-6 rounded-2xl border border-amber-500/40 bg-amber-950/30 relative group shadow-[0_0_25px_rgba(245,158,11,0.12)] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">🥇</span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-900/60 text-amber-300 border border-amber-500/40">
                      Tier 02 • Gold Elite
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-amber-200">27% B2C | 37% B2B</h3>
                  <p className="text-white/60 text-xs font-light leading-relaxed">
                    Dedicated 3D creator avatar, priority concierge support, and co-branded partner brand campaigns.
                  </p>
                  <div className="pt-2 flex items-center gap-1.5 text-[11px] text-amber-300 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>Target: From 10+ to 50 Referred Clients</span>
                  </div>
                </div>

                <div
                  onMouseMove={handleCardMouseMove}
                  className="glass-card p-6 rounded-2xl border border-amber-400/60 bg-[#160b24] relative group shadow-[0_0_30px_rgba(168,85,247,0.2)] space-y-3 ring-1 ring-amber-400/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">👑</span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-400/50">
                      Tier 03 • Platinum Master
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-amber-300">50% B2C | 60% B2B + VIP</h3>
                  <p className="text-white/60 text-xs font-light leading-relaxed">
                    Lifetime revenue share, Paris & Milan Fashion Week VIP passes, gifted couture, and direct model roadmap input.
                  </p>
                  <div className="pt-2 flex items-center gap-1.5 text-[11px] text-amber-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                    <span>Target: 50+ Referred Clients</span>
                  </div>
                </div>
              </div>

              {/* DISCOVER BUTTON (CTA TO SYSTEM PAGE) */}
              <div className="text-center pt-2">
                <button
                  onClick={() => {
                    setIsAmbassadorTransitioning(true);
                  }}
                  disabled={isAmbassadorTransitioning}
                  className={`px-8 py-4 ${
                    theme === "light"
                      ? "bg-black hover:bg-neutral-800 text-white shadow-lg"
                      : "bg-amber-400 hover:bg-amber-300 text-neutral-950 shadow-[0_0_30px_rgba(251,191,36,0.3)]"
                  } font-bold text-xs sm:text-sm tracking-widest uppercase rounded-full transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center gap-3 font-display relative overflow-hidden group`}
                  id="btn-discover-ambassadors-system"
                >
                  <Sparkles className="w-4 h-4 text-amber-500 group-hover:rotate-12 transition-transform duration-300 shrink-0" />
                  <span>
                    {language === "ar"
                      ? "استكشاف نظام سفراء الدار"
                      : language === "fr"
                      ? "Découvrir le Système d'Ambassadeurs"
                      : "Discover the Brand Ambassadors System"}
                  </span>
                  <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180 group-hover:-translate-x-1" : ""}`} />
                </button>
              </div>
            </div>
          </section>

          <div className="seam-divider" />

          {/* Testimonials Section */}
          <section id="testimonials" className="py-20 px-6 max-w-7xl mx-auto relative">
            <span className="section-watermark" aria-hidden="true">VOICES</span>
            <div className="relative z-10">
              <div className="text-center mb-16">
                <span className="eyebrow-center">The House</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 section-title" id="testimonials-section-title">
                  {t.testimonialsTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <div className="glass-card p-8 rounded-xl pull-quote flex flex-col justify-between h-full">
                  <p className="pull-quote-text font-display italic font-light text-white/90">
                    "Chromora's AI models gave our couture campaign an elegant, futuristic edge we couldn't have achieved in any physical studio photoshoot."
                  </p>
                  <div className="mt-6 border-t border-white/5 pt-4">
                    <p className="text-white font-bold text-sm">Alex Thorne</p>
                    <p className="text-white/50 text-xs font-sans font-medium">Creative Director at 'CYBERWEAR'</p>
                  </div>
                </div>

                <div className="glass-card p-8 rounded-xl pull-quote flex flex-col justify-between h-full">
                  <p className="pull-quote-text font-display italic font-light text-white/90">
                    "The virtual try-on and live catalogue synchronizations are complete game-changers. Our brand's user conversions increased by 30%!"
                  </p>
                  <div className="mt-6 border-t border-white/5 pt-4">
                    <p className="text-white font-bold text-sm">Sofia Chen</p>
                    <p className="text-white/50 text-xs font-sans font-medium">CEO of 'Eclat Boutique'</p>
                  </div>
                </div>

                <div className="glass-card p-8 rounded-xl pull-quote flex flex-col justify-between h-full">
                  <p className="pull-quote-text font-display italic font-light text-white/90">
                    "As a young label, photoshoots are often cost-prohibitive. Chromora provided world-class catalog mockups in our first evening."
                  </p>
                  <div className="mt-6 border-t border-white/5 pt-4">
                    <p className="text-white font-bold text-sm">Ben Carter</p>
                    <p className="text-white/50 text-xs font-sans font-medium">Founder of 'Urban Canvas'</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Editorial Footer */}
      <footer className="py-20 px-6 border-t border-white/10 relative bg-[#060509]">
        <div className="seam-divider" style={{ position: "absolute", top: "-1px", left: 0, right: 0, margin: 0, maxWidth: "100%" }} />
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <span className="eyebrow-center">The Invitation</span>
          <h3 className="invitation-title mb-2 font-display">{t.invitationTitle}</h3>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light font-sans leading-relaxed">
            {t.invitationDesc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury font-display py-3.5 px-8 text-xs font-bold no-underline inline-flex items-center justify-center cursor-pointer uppercase tracking-widest"
              id="btn-footer-join-waiting-list"
            >
              {language === "ar" ? "الانضمام لقائمة الانتظار" : language === "fr" ? "Rejoindre la Liste d'Attente" : "Join the Waiting List"}
            </a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdIkQyUCjD14JyAejHeftTbDns7SV0YALAU-8Rqy0nulPEG0w/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 no-underline inline-flex items-center justify-center cursor-pointer border border-white/10"
              id="btn-footer-brand-portal"
            >
              {language === "ar" ? "بوابة العلامات" : language === "fr" ? "Portail de Marque" : "Brand Portal"}
            </a>
            <a href="mailto:contact@chromora-ai.com" className="invitation-mail-link text-sm" id="footer-contact-mail">
              contact@chromora-ai.com
            </a>
          </div>


          {/* Footer Social & Legal Navigation Links (Simple White Icons - Down) */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-white/70" id="footer-social-icons-down">
            {/* Instagram - Simple White Icon */}
            <a
              href="https://www.instagram.com/chromoraai/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-200"
              id="footer-social-instagram"
              title="Instagram"
            >
              <div className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all duration-200">
                <svg className="w-3.5 h-3.5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="font-medium text-white">Instagram</span>
            </a>

            {/* Facebook - Simple White Icon */}
            <a
              href="https://www.facebook.com/ChromoraAI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-200"
              id="footer-social-facebook"
              title="Facebook"
            >
              <div className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all duration-200">
                <svg className="w-3.5 h-3.5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <span className="font-medium text-white">Facebook</span>
            </a>

            <span className="text-white/20">•</span>

            {/* Legal Terms & Conditions Button */}
            <button
              onClick={() => setLegalModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-purple-300 hover:text-white font-medium underline underline-offset-4 decoration-purple-400/40 hover:decoration-purple-300 transition-all cursor-pointer"
              id="btn-footer-legal-terms"
            >
              <Shield className="w-3.5 h-3.5 text-purple-400" />
              <span>Terms of Use</span>
            </button>
          </div>

          <div className="pt-8 border-t border-white/5 text-xs text-white/40 space-y-2">
            <p>{t.rights}</p>
            <p className="font-light">{t.baseDesc}</p>
          </div>
        </div>
      </footer>

      {/* Terms and Legal Modal */}
      <LegalTermsModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
      />

      {/* Interactive Global Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleLoginSuccess}
        currency={currency}
        language={language}
      />

      {/* Floating Scroll to Top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-black/60 border border-white/20 hover:border-violet-500 text-white hover:text-violet-300 hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md shadow-[0_0_20px_rgba(139,92,246,0.15)] flex items-center justify-center cursor-pointer group"
          title="Scroll to top"
          id="btn-scroll-to-top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </button>
      )}
    </div>
  );
}
