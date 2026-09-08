import React, { useState, useEffect, useRef } from "react";
import { LogOut, Menu, X, ArrowRight, SlidersHorizontal, Moon, Sun, Globe, Check } from "lucide-react";
import { UserProfile } from "../types";

interface NavbarProps {
  user: UserProfile | null;
  onLogout: () => void;
  onOpenAuth: (mode: "login" | "signup") => void;
  onNavigate: (section: string) => void;
  activeTab: string;
  language: "en" | "fr" | "ar";
  onLanguageChange: (lang: "en" | "fr" | "ar") => void;
  theme: "dark" | "light";
  onThemeChange: (theme: "dark" | "light") => void;
}

export default function Navbar({
  user,
  onLogout,
  onOpenAuth,
  onNavigate,
  activeTab,
  language,
  onLanguageChange,
  theme,
  onThemeChange,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const preferencesRef = useRef<HTMLDivElement>(null);
  const mobilePreferencesRef = useRef<HTMLDivElement>(null);

  // Close preferences dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        preferencesRef.current &&
        !preferencesRef.current.contains(target) &&
        mobilePreferencesRef.current &&
        !mobilePreferencesRef.current.contains(target)
      ) {
        setPreferencesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreferencesOpen(false);
      }
    };

    if (preferencesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [preferencesOpen]);

  // Scroll progress tracker
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const t = {
    en: {
      services: "OUR SERVICES",
      fitting: "HOW IT WORKS",
      house: "WHY CHROMORA?",
      workspace: "CHROMORA ATELIER",
      brandPortal: "BRAND PORTAL",
      testimonials: "TESTIMONIALS",
      cta: "JOIN THE WAITING LIST",
      ctaActive: "ENTER ATELIER",
      logout: "LEAVE HOUSE",
      preferences: "Studio Preferences",
      theme: "Theme Mode",
      darkMode: "Dark Mode",
      lightMode: "Light Mode",
      language: "Select Language",
      instantSync: "Instant Studio Sync",
    },
    fr: {
      services: "SERVICES",
      fitting: "FONCTIONNEMENT",
      house: "POURQUOI NOUS",
      workspace: "ATELIER",
      brandPortal: "PORTAIL MARQUE",
      testimonials: "TÉMOIGNAGES",
      cta: "LISTE D'ATTENTE",
      ctaActive: "ACCÈS ATELIER",
      logout: "QUITTER",
      preferences: "Préférences Atelier",
      theme: "Mode Thème",
      darkMode: "Mode Sombre",
      lightMode: "Mode Clair",
      language: "Choisir la Langue",
      instantSync: "Synchronisation Instantanée",
    },
    ar: {
      services: "خدماتنا",
      fitting: "كيف تعمل المنظومة",
      house: "لماذا كرومورا؟",
      workspace: "أتيليه كرومورا",
      brandPortal: "بوابة العلامات",
      testimonials: "آراء العملاء",
      cta: "الانضمام لقائمة الانتظار",
      ctaActive: "دخول الأتيليه",
      logout: "تسجيل الخروج",
      preferences: "تفضيلات الأتيليه",
      theme: "مظهر الشاشة",
      darkMode: "الوضع الداكن",
      lightMode: "الوضع الفاتح",
      language: "اختيار اللغة",
      instantSync: "تحديث فوري للإعدادات",
    },
  }[language];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#160a2c]/80 bg-gradient-to-r from-purple-950/70 via-[#23103e]/75 to-purple-950/70 backdrop-blur-2xl border-b border-purple-300/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37),inset_0_1px_0_rgba(255,255,255,0.12)] h-16 flex items-center px-3 sm:px-5 lg:px-6 xl:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between h-full relative">
        
        {/* Left Side: Logo & Brand Name */}
        <div 
          onClick={() => onNavigate("landing")} 
          className="cursor-pointer select-none flex items-center gap-2 sm:gap-2.5 h-full shrink-0 group mr-2"
          id="navbar-logo"
        >
          <img 
            src={theme === "light" ? "/1.png" : "/Logo.png"} 
            alt="Chromora Logo" 
            className={`w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105 ${
              theme === "light" ? "drop-shadow-sm" : "drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]"
            }`}
          />
          <span className="font-sans text-sm sm:text-base xl:text-lg font-black tracking-[0.18em] sm:tracking-[0.22em] text-white leading-none group-hover:text-violet-200 transition-colors duration-300 flex items-center">
            CHROMORA
          </span>
        </div>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden xl:flex items-center justify-center gap-1 xl:gap-1.5 2xl:gap-3.5 h-full whitespace-nowrap px-1">
          {(["services", "fitting", "house", "workspace", "testimonials"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => onNavigate(tab)}
                className={`text-[9.5px] xl:text-[10px] 2xl:text-[11px] font-bold tracking-[0.06em] xl:tracking-[0.1em] uppercase transition-all duration-300 cursor-pointer h-full flex items-center justify-center relative px-1.5 xl:px-2 2xl:px-2.5 group ${
                  isActive ? "text-white" : "text-white/55 hover:text-white"
                }`}
                id={`nav-${tab}`}
              >
                <span className="leading-none flex items-center">{t[tab]}</span>
                {/* Underline indicators */}
                <span className={`absolute bottom-0 left-1.5 right-1.5 h-[2px] bg-gradient-to-r from-violet-400 to-indigo-300 transition-transform duration-300 rounded-full ${
                  isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-60"
                }`} />
              </button>
            );
          })}
        </div>

        {/* Right Side: Action Buttons & CTAs */}
        <div className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 h-full whitespace-nowrap shrink-0">
          
          {/* User Auth Buttons / Waiting List CTA */}
          {user ? (
            <div className="flex items-center gap-1.5 xl:gap-2 h-full" id="user-profile-menu">
              <span className="text-[9.5px] xl:text-[10px] font-bold tracking-wider text-violet-300 max-w-[80px] xl:max-w-[100px] truncate hidden xl:inline-block">
                {user.fullName.toUpperCase()}
              </span>
              <button
                onClick={() => onNavigate("workspace")}
                className="px-2.5 xl:px-3 py-1.5 bg-white/5 border border-white/15 hover:border-white/40 text-white font-extrabold rounded-full text-[9px] xl:text-[10px] tracking-wider uppercase hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.05)] cursor-pointer flex items-center gap-1.5 h-8"
                id="btn-workspace-header"
              >
                <span>{t.ctaActive}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-1 text-[9px] xl:text-[10px] tracking-wider font-bold uppercase text-red-400 hover:text-red-300 transition-colors cursor-pointer ml-1"
                id="btn-logout"
              >
                <LogOut className="w-3 h-3" />
                {t.logout}
              </button>
            </div>
          ) : (
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 xl:px-3.5 py-1.5 bg-white/5 border border-white/20 hover:border-white/50 text-white font-extrabold rounded-full text-[9px] xl:text-[10px] tracking-[0.05em] xl:tracking-[0.08em] uppercase hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95 transition-all duration-300 cursor-pointer h-8 flex items-center justify-center no-underline"
              id="btn-join-waiting-list"
            >
              {t.cta}
            </a>
          )}

          {/* BRAND PORTAL Button - Unique Framed Pill in Purple */}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdIkQyUCjD14JyAejHeftTbDns7SV0YALAU-8Rqy0nulPEG0w/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 xl:px-3.5 py-1.5 border rounded-full text-[9px] xl:text-[10px] font-bold tracking-[0.05em] xl:tracking-[0.08em] uppercase transition-all duration-300 cursor-pointer h-8 flex items-center justify-center whitespace-nowrap active:scale-95 bg-purple-950/60 border-purple-500/60 hover:border-purple-300 text-purple-100 hover:text-white hover:bg-purple-900/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] no-underline"
            id="btn-brand-portal-header"
          >
            <span>{t.brandPortal}</span>
          </a>

          {/* PREFERENCES BUTTON (Beside Brand Portal Button) */}
          <div className="relative" ref={preferencesRef}>
            <button
              onClick={() => setPreferencesOpen(!preferencesOpen)}
              className={`w-8 h-8 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95 ${
                preferencesOpen
                  ? "bg-purple-600 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                  : "bg-purple-950/60 border-purple-500/50 hover:border-purple-300 text-purple-200 hover:text-white hover:bg-purple-900/80 shadow-[0_0_10px_rgba(168,85,247,0.2)]"
              }`}
              id="btn-preferences-toggle"
              aria-label="Studio Preferences: Theme & Language"
              title={t.preferences}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            {/* Desktop Preferences Popover */}
            {preferencesOpen && (
              <div
                className="absolute top-10 right-0 rtl:right-auto rtl:left-0 w-72 sm:w-80 rounded-2xl bg-[#190d2e]/98 border border-purple-400/35 shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_30px_rgba(168,85,247,0.2)] backdrop-blur-2xl p-4 z-50 animate-fade-in text-start"
                id="preferences-dropdown"
              >
                {/* Popover Header */}
                <div className="flex items-center justify-between pb-3 border-b border-purple-400/20 mb-3.5">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-purple-300" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      {t.preferences}
                    </span>
                  </div>
                  <button
                    onClick={() => setPreferencesOpen(false)}
                    className="text-white/45 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
                    aria-label="Close preferences"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 1. Appearance / Theme */}
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-purple-300/80">
                      {t.theme}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onThemeChange("dark")}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        theme === "dark"
                          ? "bg-purple-900/70 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.35)]"
                          : "bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10"
                      }`}
                      id="theme-select-dark"
                    >
                      <Moon className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                      <span>{t.darkMode}</span>
                      {theme === "dark" && <Check className="w-3 h-3 text-purple-300 ml-auto shrink-0" />}
                    </button>
                    <button
                      onClick={() => onThemeChange("light")}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                        theme === "light"
                          ? "bg-purple-900/70 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.35)]"
                          : "bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10"
                      }`}
                      id="theme-select-light"
                    >
                      <Sun className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>{t.lightMode}</span>
                      {theme === "light" && <Check className="w-3 h-3 text-purple-300 ml-auto shrink-0" />}
                    </button>
                  </div>
                </div>

                {/* 2. Language Selection */}
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Globe className="w-3 h-3 text-purple-300/80" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-purple-300/80">
                      {t.language}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { code: "en", label: "English", flag: "🇬🇧", badge: "EN" },
                      { code: "fr", label: "Français", flag: "🇫🇷", badge: "FR" },
                      { code: "ar", label: "العربية", flag: "🇹🇳", badge: "AR" },
                    ].map((item) => {
                      const isSelected = language === item.code;
                      return (
                        <button
                          key={item.code}
                          onClick={() => onLanguageChange(item.code as "en" | "fr" | "ar")}
                          className={`flex items-center justify-between py-2 px-3 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                            isSelected
                              ? "bg-purple-900/70 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                              : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/10"
                          }`}
                          id={`lang-select-${item.code}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-sm">{item.flag}</span>
                            <span className="font-semibold">{item.label}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono opacity-60 uppercase">{item.badge}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-purple-300" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Footnote */}
                <div className="mt-3.5 pt-2.5 border-t border-purple-400/15 flex items-center justify-center">
                  <span className="text-[9px] text-purple-200/50 tracking-wider uppercase font-mono">
                    {t.instantSync}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile: Preferences + Hamburger */}
        <div className="lg:hidden flex items-center gap-2" ref={mobilePreferencesRef}>
          <button
            onClick={() => setPreferencesOpen(!preferencesOpen)}
            className={`w-8 h-8 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95 ${
              preferencesOpen
                ? "bg-purple-600 border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]"
                : "bg-purple-950/60 border-purple-500/50 text-purple-200"
            }`}
            id="btn-preferences-toggle-mobile"
            aria-label="Studio Preferences"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-center"
            id="btn-mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-[#1e1138]/98 backdrop-blur-2xl border-b border-purple-300/25 shadow-[0_15px_35px_rgba(147,51,234,0.3)] flex flex-col gap-4 p-6 z-50 animate-fade-in" id="mobile-menu-panel">
          
          {/* Quick Preferences Bar in Mobile Menu */}
          <div className="p-3 rounded-2xl bg-purple-950/40 border border-purple-400/20 mb-1">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-300 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3 h-3" />
                {t.preferences}
              </span>
              {/* Theme toggle pill */}
              <div className="flex items-center bg-black/40 border border-white/10 rounded-full p-0.5">
                <button
                  onClick={() => onThemeChange("dark")}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-all ${
                    theme === "dark" ? "bg-purple-600 text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  <Moon className="w-2.5 h-2.5" />
                  Dark
                </button>
                <button
                  onClick={() => onThemeChange("light")}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-all ${
                    theme === "light" ? "bg-purple-600 text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  <Sun className="w-2.5 h-2.5" />
                  Light
                </button>
              </div>
            </div>

            {/* Quick language buttons */}
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { code: "en", label: "EN", flag: "🇬🇧" },
                { code: "fr", label: "FR", flag: "🇫🇷" },
                { code: "ar", label: "العربية", flag: "🇹🇳" },
              ].map((item) => (
                <button
                  key={item.code}
                  onClick={() => onLanguageChange(item.code as "en" | "fr" | "ar")}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                    language === item.code
                      ? "bg-purple-900/80 border-purple-400 text-white shadow-sm"
                      : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  <span>{item.flag}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {(["services", "fitting", "house", "workspace", "testimonials", "brandPortal"] as const).map((tab) => (
            tab === "brandPortal" ? (
              <a
                key={tab}
                href="https://docs.google.com/forms/d/e/1FAIpQLSdIkQyUCjD14JyAejHeftTbDns7SV0YALAU-8Rqy0nulPEG0w/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left py-2.5 text-[11px] font-bold tracking-widest uppercase border-b border-white/5 flex items-center justify-between text-purple-300 font-extrabold"
              >
                <span>{t[tab]}</span>
                <span className="text-[9px] bg-purple-600/30 border border-purple-500/50 text-purple-200 px-2 py-0.5 rounded-full font-mono">
                  NEW
                </span>
              </a>
            ) : (
              <button
                key={tab}
                onClick={() => {
                  onNavigate(tab);
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2.5 text-[11px] font-bold tracking-widest uppercase border-b border-white/5 transition-colors flex items-center justify-between ${
                  activeTab === tab ? "text-purple-300 font-extrabold" : "text-white/60 hover:text-white"
                }`}
              >
                <span>{t[tab]}</span>
                {activeTab === tab && <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>}
              </button>
            )
          ))}

          {user ? (
            <div className="flex flex-col gap-3 pt-2">
              <span className="text-xs font-bold tracking-widest text-violet-300">{user.fullName.toUpperCase()}</span>
              <button
                onClick={() => {
                  onNavigate("workspace");
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 bg-white text-black font-extrabold rounded-full text-xs tracking-widest uppercase flex items-center justify-center gap-2"
              >
                <span>{t.ctaActive}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="text-xs text-red-400 font-bold uppercase tracking-widest py-2 text-center"
              >
                {t.logout}
              </button>
            </div>
          ) : (
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 bg-white/10 border border-white/30 text-white font-extrabold rounded-full text-xs tracking-widest uppercase flex items-center justify-center gap-2 mt-2 text-center"
            >
              <span>{t.cta}</span>
            </a>
          )}
        </div>
      )}

      {/* Elegant horizontal scroll progress indicator line */}
      <div 
        className="absolute bottom-0 left-0 h-[2.5px] bg-purple-300 shadow-[0_0_10px_rgba(216,180,254,0.8)] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
        id="navbar-scroll-progress-bar"
      />
    </nav>
  );
}
