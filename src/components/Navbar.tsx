import React, { useState, useEffect } from "react";
import { LogOut, Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { UserProfile } from "../types";

interface NavbarProps {
  user: UserProfile | null;
  onLogout: () => void;
  onOpenAuth: (mode: "login" | "signup") => void;
  language: "en" | "fr" | "ar";
  onNavigate: (section: string) => void;
  activeTab: string;
}

export default function Navbar({
  user,
  onLogout,
  onOpenAuth,
  language,
  onNavigate,
  activeTab,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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
    },
    fr: {
      services: "NOS SERVICES",
      fitting: "COMMENT ÇA MARCHE",
      house: "POURQUOI CHROMORA ?",
      workspace: "ATELIER CHROMORA",
      brandPortal: "PORTAIL DE MARQUE",
      testimonials: "TÉMOIGNAGES",
      cta: "REJOINDRE LA LISTE",
      ctaActive: "ENTRER DANS L'ATELIER",
      logout: "SE DÉCONNECTER",
    },
    ar: {
      services: "خدماتنا",
      fitting: "كيف نعمل",
      house: "لماذا كرومورا؟",
      workspace: "أتيليه كرومورا",
      brandPortal: "بوابة العلامات",
      testimonials: "آراء العملاء",
      cta: "الانضمام لقائمة الانتظار",
      ctaActive: "دخول الأتيليه",
      logout: "تسجيل الخروج",
    },
  }[language];


  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#160a2c]/80 bg-gradient-to-r from-purple-950/70 via-[#23103e]/75 to-purple-950/70 backdrop-blur-2xl border-b border-purple-300/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37),inset_0_1px_0_rgba(255,255,255,0.12)] h-16 flex items-center px-6 lg:px-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between h-full relative">
        
        {/* Left Side: Logo & Brand Name */}
        <div 
          onClick={() => onNavigate("landing")} 
          className="cursor-pointer select-none flex items-center gap-2.5 sm:gap-3 h-full shrink-0 group mr-2"
          id="navbar-logo"
        >
          <img 
            src="/Logo.png" 
            alt="Chromora Logo" 
            className="w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]"
          />
          <span className="font-sans text-sm sm:text-base xl:text-lg font-black tracking-[0.2em] sm:tracking-[0.24em] text-white leading-none group-hover:text-violet-200 transition-colors duration-300 flex items-center">
            CHROMORA
          </span>
        </div>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden xl:flex items-center justify-center gap-1.5 xl:gap-2.5 2xl:gap-5 h-full whitespace-nowrap px-2">
          {(["services", "fitting", "house", "workspace", "testimonials"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => onNavigate(tab)}
                className={`text-[9.5px] xl:text-[10px] 2xl:text-[11px] font-bold tracking-[0.08em] xl:tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer h-full flex items-center justify-center relative px-2 xl:px-2.5 2xl:px-3 group ${
                  isActive ? "text-white" : "text-white/55 hover:text-white"
                }`}
                id={`nav-${tab}`}
              >
                <span className="leading-none flex items-center">{t[tab]}</span>
                {/* Underline indicators */}
                <span className={`absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-violet-400 to-indigo-300 transition-transform duration-300 rounded-full ${
                  isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-60"
                }`} />
              </button>
            );
          })}
        </div>

        {/* Right Side: Action Buttons & CTAs */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 h-full whitespace-nowrap shrink-0">
          
          {/* User Auth Buttons / Waiting List CTA */}
          {user ? (
            <div className="flex items-center gap-2 xl:gap-2.5 h-full" id="user-profile-menu">
              <span className="text-[9.5px] xl:text-[10.5px] font-bold tracking-widest text-violet-300 max-w-[80px] xl:max-w-[100px] truncate hidden xl:inline-block">
                {user.fullName.toUpperCase()}
              </span>
              <button
                onClick={() => onNavigate("workspace")}
                className="px-3 xl:px-3.5 py-1.5 bg-white/5 border border-white/15 hover:border-white/40 text-white font-extrabold rounded-full text-[9px] xl:text-[10px] tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.05)] cursor-pointer flex items-center gap-1.5 h-8"
                id="btn-workspace-header"
              >
                <span>{t.ctaActive}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-1 text-[9px] xl:text-[10px] tracking-widest font-bold uppercase text-red-400 hover:text-red-300 transition-colors cursor-pointer ml-1"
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
              className="px-3 xl:px-3.5 py-1.5 bg-white/5 border border-white/20 hover:border-white/50 text-white font-extrabold rounded-full text-[9px] xl:text-[10px] tracking-[0.06em] xl:tracking-[0.09em] uppercase hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95 transition-all duration-300 cursor-pointer h-8 flex items-center justify-center no-underline"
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
            className="px-3 xl:px-3.5 py-1.5 border rounded-full text-[9px] xl:text-[10px] font-bold tracking-[0.06em] xl:tracking-[0.09em] uppercase transition-all duration-300 cursor-pointer h-8 flex items-center justify-center whitespace-nowrap active:scale-95 bg-purple-950/60 border-purple-500/60 hover:border-purple-300 text-purple-100 hover:text-white hover:bg-purple-900/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] no-underline"
            id="btn-brand-portal-header"
          >
            <span>{t.brandPortal}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-center"
          id="btn-mobile-menu"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-[#1e1138]/85 backdrop-blur-2xl border-b border-purple-300/25 shadow-[0_15px_35px_rgba(147,51,234,0.2)] flex flex-col gap-4 p-6 z-50 animate-fade-in" id="mobile-menu-panel">
          {(["services", "fitting", "house", "workspace", "testimonials", "brandPortal"] as const).map((tab) => (
            tab === "brandPortal" ? (
              <a
                key={tab}
                href="https://docs.google.com/forms/d/e/1FAIpQLSdIkQyUCjD14JyAejHeftTbDns7SV0YALAU-8Rqy0nulPEG0w/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-left rtl:text-right py-2.5 text-[11px] font-bold tracking-widest uppercase border-b border-white/5 flex items-center justify-between text-purple-300 font-extrabold"
              >
                <span>{t[tab]}</span>
                <span className="text-[9px] bg-purple-600/30 border border-purple-500/50 text-purple-200 px-2 py-0.5 rounded-full font-mono">
                  NEW
                </span>
              </a>
            ) : (
              <button
                key={tab}
                onClick={() => { onNavigate(tab); setMobileMenuOpen(false); }}
                className={`text-left rtl:text-right py-2.5 text-[11px] font-bold tracking-widest uppercase border-b border-white/5 flex items-center justify-between ${
                  activeTab === tab
                    ? "text-violet-300"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <span>{t[tab]}</span>
              </button>
            )
          ))}

          {user ? (
            <div className="flex flex-col gap-3 pt-2">
              <span className="text-xs font-bold tracking-widest text-violet-300">{user.fullName.toUpperCase()}</span>
              <button
                onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                className="text-left rtl:text-right py-2 text-[11px] tracking-widest font-bold uppercase text-red-400 hover:text-red-300 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {t.logout}
              </button>
            </div>
          ) : (
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 mt-2 rounded-full bg-white/10 border border-white/25 text-white font-black text-center text-[11px] tracking-widest uppercase transition-colors hover:bg-white hover:text-black block"
            >
              {t.cta}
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

