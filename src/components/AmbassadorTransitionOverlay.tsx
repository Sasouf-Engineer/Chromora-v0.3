import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

interface AmbassadorTransitionOverlayProps {
  isActive: boolean;
  onMidpoint: () => void;
  onComplete: () => void;
  theme?: "dark" | "light";
  language?: "en" | "fr" | "ar";
}

export default function AmbassadorTransitionOverlay({
  isActive,
  onMidpoint,
  onComplete,
  theme = "dark",
  language = "en",
}: AmbassadorTransitionOverlayProps) {
  const [phase, setPhase] = useState<"idle" | "entering" | "revealing" | "exiting">("idle");
  const isLight = theme === "light";

  useEffect(() => {
    if (!isActive) {
      setPhase("idle");
      return;
    }

    // Phase 1: Panels slide shut to center (0ms - 400ms)
    setPhase("entering");

    // Phase 2: Emblem and golden laser flare at peak (400ms - 800ms)
    const timerMidpoint = setTimeout(() => {
      setPhase("revealing");
      onMidpoint();
    }, 700);

    // Phase 3: Part the curtains / slide out (850ms - 1300ms)
    const timerExiting = setTimeout(() => {
      setPhase("exiting");
    }, 950);

    // Complete transition and clean up (1350ms)
    const timerComplete = setTimeout(() => {
      setPhase("idle");
      onComplete();
    }, 1400);

    return () => {
      clearTimeout(timerMidpoint);
      clearTimeout(timerExiting);
      clearTimeout(timerComplete);
    };
  }, [isActive]);

  if (!isActive && phase === "idle") return null;

  const t = {
    en: {
      brand: "MAISON CHROMORA",
      badge: "ELITE PARTNERSHIP",
      title: "THE BRAND AMBASSADORS SYSTEM",
      subtitle: "ENTERING THE EXCLUSIVE CREATOR ATELIER",
      loading: "CURATING CREATOR NETWORK",
    },
    fr: {
      brand: "MAISON CHROMORA",
      badge: "PARTENARIAT D'ÉLITE",
      title: "LE SYSTÈME D'AMBASSADEURS",
      subtitle: "ENTRÉE AU CERCLE PRIVÉ DES CRÉATEURS",
      loading: "OUVERTURE DU RÉSEAU AMBASSADEUR",
    },
    ar: {
      brand: "دار كرومورا",
      badge: "شراكة النخبة",
      title: "نظام سفراء الدار",
      subtitle: "الانضمام إلى دائرة المبدعين الحصرية",
      loading: "فتح شبكة السفراء المعتمدين",
    },
  }[language] || {
    brand: "MAISON CHROMORA",
    badge: "ELITE PARTNERSHIP",
    title: "THE BRAND AMBASSADORS SYSTEM",
    subtitle: "ENTERING THE EXCLUSIVE CREATOR ATELIER",
    loading: "CURATING CREATOR NETWORK",
  };

  const isExiting = phase === "exiting";

  return (
    <div 
      className="fixed inset-0 z-[9990] pointer-events-auto select-none overflow-hidden"
      id="ambassador-transition-overlay"
      role="status"
      aria-live="polite"
      aria-label="Exploring Brand Ambassadors System"
    >
      {/* Top Architectural Silk Curtain */}
      <motion.div
        initial={{ y: "-100%" }}
        animate={{ y: isExiting ? "-100%" : "0%" }}
        transition={{ 
          duration: isExiting ? 0.45 : 0.42, 
          ease: isExiting ? [0.76, 0, 0.24, 1] : [0.16, 1, 0.3, 1] 
        }}
        className={`absolute top-0 left-0 w-full h-1/2 ${
          isLight
            ? "bg-[#faf8f5] border-b-2 border-amber-400/40 shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
            : "bg-[#090214] border-b-2 border-amber-400/50 shadow-[0_10px_50px_rgba(0,0,0,0.9)]"
        }`}
      >
        {/* Subtle decorative fine lines */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:20px_20px]" />
      </motion.div>

      {/* Bottom Architectural Silk Curtain */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: isExiting ? "100%" : "0%" }}
        transition={{ 
          duration: isExiting ? 0.45 : 0.42, 
          ease: isExiting ? [0.76, 0, 0.24, 1] : [0.16, 1, 0.3, 1] 
        }}
        className={`absolute bottom-0 left-0 w-full h-1/2 ${
          isLight
            ? "bg-[#f4f1ea] border-t-2 border-amber-400/40 shadow-[0_-10px_40px_rgba(0,0,0,0.06)]"
            : "bg-[#07010f] border-t-2 border-amber-400/50 shadow-[0_-10px_50px_rgba(0,0,0,0.9)]"
        }`}
      >
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:20px_20px]" />
      </motion.div>

      {/* Golden Center Laser Beam along the Seam */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ 
          scaleX: isExiting ? 0 : 1, 
          opacity: isExiting ? 0 : [0, 1, 0.8] 
        }}
        transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.9)] z-10 pointer-events-none"
      />

      {/* Center Couture Maison Crest & Typography */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 15 }}
          animate={{ 
            scale: isExiting ? 1.08 : 1, 
            opacity: isExiting ? 0 : 1,
            y: isExiting ? -10 : 0
          }}
          transition={{ duration: isExiting ? 0.35 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center px-6 max-w-lg mx-auto"
        >
          {/* Animated Gold Ring with Chromora Logo */}
          <div className="relative mb-6 flex items-center justify-center">
            {/* Ambient Gold Halo */}
            <div className={`absolute w-32 h-32 rounded-full ${
              isLight ? "bg-amber-300/25" : "bg-amber-400/20"
            } blur-2xl pointer-events-none`} />

            {/* Rotating Outer Geometric Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-dashed ${
                isLight ? "border-amber-500/60" : "border-amber-400/60"
              } flex items-center justify-center`}
            />

            {/* Solid Inner Crest Disc */}
            <div className={`absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full ${
              isLight 
                ? "bg-white border border-amber-300 shadow-[0_4px_20px_rgba(251,191,36,0.25)]" 
                : "bg-[#120421] border border-amber-400/50 shadow-[0_0_30px_rgba(251,191,36,0.4)]"
            } flex items-center justify-center`}>
              <img
                src={isLight ? "/1.png" : "/Logo.png"}
                alt="Chromora Logo"
                className="w-9 h-9 sm:w-11 sm:h-11 object-contain drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]"
              />
            </div>
          </div>

          {/* Micro Pill Badge */}
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase mb-3 ${
            isLight
              ? "bg-amber-100/90 text-amber-900 border border-amber-300/80"
              : "bg-amber-950/80 text-amber-300 border border-amber-400/40"
          }`}>
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>{t.badge}</span>
          </div>

          {/* Maison Title */}
          <h2 className={`text-xs font-sans tracking-[0.3em] uppercase mb-1.5 ${
            isLight ? "text-neutral-500" : "text-white/60"
          }`}>
            {t.brand}
          </h2>

          {/* Main Ambassadors Heading (Solid, No gradient text) */}
          <h1 className={`text-xl sm:text-2xl md:text-3xl font-display font-bold tracking-tight mb-2 ${
            isLight ? "text-neutral-950" : "text-amber-300"
          }`}>
            {t.title}
          </h1>

          {/* Subtitle */}
          <p className={`text-xs sm:text-sm font-light tracking-wide max-w-sm mb-6 ${
            isLight ? "text-neutral-600" : "text-white/70"
          }`}>
            {t.subtitle}
          </p>

          {/* High-Precision Gold Filament Progress Bar */}
          <div className={`w-44 h-1 rounded-full overflow-hidden relative ${
            isLight ? "bg-black/10" : "bg-white/15"
          }`}>
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="h-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)] rounded-full"
            />
          </div>

          {/* Live Status Label */}
          <div className="flex items-center gap-2 mt-3">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className={`text-[10px] font-mono tracking-widest uppercase ${
              isLight ? "text-neutral-500" : "text-amber-200/80"
            }`}>
              {t.loading}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
