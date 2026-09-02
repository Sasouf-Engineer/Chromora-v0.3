import React from "react";

interface HeroProps {
  onEnterAtelier: () => void;
  language: "en" | "fr" | "ar";
}

export default function Hero({ onEnterAtelier, language }: HeroProps) {
  const isRtl = language === "ar";

  const t = {
    en: {
      topBadge: "Modern Fashion & Styling",
      titleLine1: "Unlock",
      titleLine2: "Your",
      titleLine3: "Instant",
      titleLine4: "Aura",
      desc: "Try on designer outfits virtually, find flattering colors for your skin tone, and discover complete looks from authentic fashion brands with ease.",
      btnText: "Join the Waiting List",
      activeModels: "Active Models",
      generationActive: "Live Preview",
      taggingSystem: "Style Guide",
      silhouettesDetected: "Curated Designer Looks",
    },
    fr: {
      topBadge: "Mode & Stylisme Contemporain",
      titleLine1: "Révélez",
      titleLine2: "Votre",
      titleLine3: "Aura",
      titleLine4: "Instantanée",
      desc: "Essayez des tenues de créateurs en photo, trouvez vos couleurs idéales et composez des looks complets auprès de vraies marques de mode.",
      btnText: "Rejoindre la liste d'attente",
      activeModels: "Modèles Actifs",
      generationActive: "Aperçu en Direct",
      taggingSystem: "Guide de Style",
      silhouettesDetected: "Silhouettes Élégantes & Tendance",
    },
    ar: {
      topBadge: "عالم الأزياء والتنسيق العصري",
      titleLine1: "اكتشف",
      titleLine2: "هالتك",
      titleLine3: "الفورية",
      titleLine4: "الخالدة",
      desc: "جربي قياس أحدث الأزياء افتراضياً، اختاري الألوان التي تبرز جمالكِ، ونسقي إطلالات متكاملة من ماركات عالمية بكل سهولة وبساطة.",
      btnText: "الانضمام لقائمة الانتظار",
      activeModels: "عارضات نشطة",
      generationActive: "معاينة مباشرة",
      taggingSystem: "دليل الأناقة",
      silhouettesDetected: "إطلالات أنيقة ومختارة",
    },
  }[language];

  return (
    <section className="relative min-h-[95vh] flex flex-col justify-center pt-24 pb-12 px-6 lg:px-12 overflow-hidden" id="hero-section">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* LEFT SIDE: TYPOGRAPHY & CTA */}
        <div className="flex flex-col items-start text-start order-2 lg:order-1">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span>
            {t.topBadge}
          </div>
          
          {/* Large Headline */}
          <h1 className="text-[50px] sm:text-[70px] xl:text-[90px] leading-[0.9] font-black tracking-tighter mb-8 uppercase text-start">
            {t.titleLine1} <br /> {t.titleLine2} <br /> 
            <span>{t.titleLine3} </span>
            <span className="relative inline-block">
              {/* Behind-text purple aura glow */}
              <span className="absolute inset-0 bg-violet-500/40 blur-2xl rounded-full scale-150 -z-10 translate-y-2"></span>
              <span className="relative z-10 text-violet-300 text-shadow-glow">{t.titleLine4}</span>
            </span>
          </h1>
          
          {/* Subheading description */}
          <p className="text-base sm:text-lg text-white/50 max-w-md leading-relaxed mb-10 font-light text-start">
            {t.desc}
          </p>

          {/* CTA Buttons & Avatar Row */}
          <div className="flex flex-col sm:flex-row items-center gap-8 w-full sm:w-auto">
            {/* Action Button */}
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLScFCX3hI29RPr99LfanITuLiedzKdisBJ4FiXFRtKA-Hk5Acg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-5 bg-white text-black font-bold rounded-full text-xs sm:text-sm uppercase tracking-widest hover:bg-violet-400 hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(139,92,246,0.2)] hover:shadow-[0_0_50px_rgba(139,92,246,0.4)] w-full sm:w-auto cursor-pointer flex items-center justify-center no-underline text-center"
              id="hero-btn-join-waiting-list"
            >
              {t.btnText}
            </a>
            
            {/* Social Avatar Pile */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3 rtl:space-x-reverse">
                <div className="w-10 h-10 rounded-full border-2 border-[#0b0114] overflow-hidden bg-zinc-800">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" alt="Model" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-[#0b0114] overflow-hidden bg-zinc-800">
                  <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&q=80" alt="Model" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-[#0b0114] bg-violet-800 text-[10px] font-bold text-white">
                  4.2k+
                </div>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 leading-tight text-start">
                {t.activeModels.split(" ").map((word, i) => (
                  <React.Fragment key={i}>
                    {word} <br />
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE: PORTRAIT PRESENTATION */}
        <div className="relative order-1 lg:order-2 group">
          <div className="w-full aspect-square relative rounded-[40px] xl:rounded-[60px] overflow-hidden border border-white/10 shadow-2xl max-w-[560px] mx-auto lg:max-w-none">
            
            {/* Color gradient overlays for cinematic mood */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0114] via-[#0b0114]/20 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-0 bg-violet-900/10 mix-blend-overlay z-10 pointer-events-none"></div>
            
            {/* Main Subject Image */}
            <img 
              src="/Hero%20Section.jpg" 
              alt="Fashion Model Showcase" 
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Dynamic Badge (Top Left) */}
            <div className="absolute top-6 sm:top-10 left-6 sm:left-10 z-20 bg-[#120721]/60 border border-white/20 backdrop-blur-md px-4 py-3 rounded-2xl flex items-center gap-3 float-slow-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">{t.generationActive}</span>
            </div>

            {/* Glassmorphism Tagging System (Bottom Right) */}
            <div className="absolute bottom-10 sm:bottom-20 right-6 sm:right-10 z-20 bg-[#120721]/40 border border-white/20 backdrop-blur-md p-4 rounded-2xl max-w-[180px] sm:max-w-[220px] float-slow-2">
              <span className="text-[9px] text-violet-300 font-bold uppercase tracking-widest block mb-1">{t.taggingSystem}</span>
              <span className="text-xs sm:text-sm font-medium text-white block text-start">{t.silhouettesDetected}</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
