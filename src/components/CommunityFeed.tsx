import React, { useState } from "react";
import { Heart, Sparkles, User, Landmark, HelpCircle, Eye } from "lucide-react";
import { CommunityLook, ColorSwatch } from "../types";

interface CommunityFeedProps {
  publishedLooks: CommunityLook[];
  onLikeLook: (lookId: string) => void;
  language: "en" | "fr" | "ar";
}

// Preloaded luxurious community designs
const INITIAL_COMMUNITY_LOOKS: CommunityLook[] = [
  {
    id: "comm_1",
    authorName: "Inès El-Mahdi",
    authorPic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    title: "Sirocco Midnight",
    occasion: "Cello Recital in Sidi Bou Said",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    likes: 142,
    hasLiked: false,
    designerNotes: "Crafted around deep amethyst silks that flutter in the marine wind, paired with structural Tunis silver cuffs and a modern geometric cape.",
    palette: [
      { name: "Sidi Bou Blue", hex: "#0055a5" },
      { name: "Amethyst Dusk", hex: "#483c6c" },
      { name: "TND Silver", hex: "#e2e8f0" },
    ],
  },
  {
    id: "comm_2",
    authorName: "Sofiane Ben-Youssef",
    authorPic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
    title: "Oasis Nomade",
    occasion: "Sunset Desert Gala in Tozeur",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    likes: 89,
    hasLiked: false,
    designerNotes: "A tailored cyber-linen trench draped over heavy traditional gold woven silk. The sand-colored drapes are anchored by modern carbon-fiber boots.",
    palette: [
      { name: "Tozeur Sand", hex: "#e2b683" },
      { name: "Couture Charcoal", hex: "#1f2937" },
      { name: "Maison Gold", hex: "#cba876" },
    ],
  },
  {
    id: "comm_3",
    authorName: "Farah Kallel",
    authorPic: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    title: "Jasmine Cybernetics",
    occasion: "Avant-Garde Showcase at Carthage",
    imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    likes: 247,
    hasLiked: false,
    designerNotes: "A pure pristine white structured jacket flowing into a dual-toned holographic pleated skirt. Embellished with Tunis filigree metal necklaces.",
    palette: [
      { name: "Tunis Jasmine", hex: "#fafaf5" },
      { name: "Holo Amethyst", hex: "#8b5cf6" },
      { name: "Liquid Silver", hex: "#cbd5e1" },
    ],
  },
];

export default function CommunityFeed({
  publishedLooks,
  onLikeLook,
  language,
}: CommunityFeedProps) {
  const [localCommunityLooks, setLocalCommunityLooks] = useState<CommunityLook[]>(INITIAL_COMMUNITY_LOOKS);
  const [activeFilter, setActiveFilter] = useState<"all" | "trending">("all");

  const handleLike = (id: string) => {
    // Check if it belongs to pre-loaded list or dynamic user publishes
    const isInPreloaded = localCommunityLooks.some((l) => l.id === id);
    if (isInPreloaded) {
      setLocalCommunityLooks((prev) =>
        prev.map((look) => {
          if (look.id === id) {
            const hasLiked = !look.hasLiked;
            return {
              ...look,
              hasLiked,
              likes: hasLiked ? look.likes + 1 : look.likes - 1,
            };
          }
          return look;
        })
      );
    } else {
      onLikeLook(id);
    }
  };

  const allLooks = [...publishedLooks, ...localCommunityLooks];
  const sortedLooks =
    activeFilter === "trending" ? [...allLooks].sort((a, b) => b.likes - a.likes) : allLooks;

  const t = {
    en: {
      eyebrow: "Maison Community Board",
      title: "The Runway Feed",
      subtitle: "Browse designs composed by our global couture community.",
      all: "All Submissions",
      trending: "Trending First",
      love: "Love Design",
      notes: "Couture Notes",
      contestBannerTitle: "Maison Design Contest: Carthage Dream",
      contestBannerDesc: "Evoke outfits celebrating Carthage ruins in the year 2099. Top styled design wins a physical 1-of-1 bespoke satin drape shipped to Tunis.",
    },
    fr: {
      eyebrow: "Tableau de la Communauté",
      title: "Le Défilé Virtuel",
      subtitle: "Découvrez les créations de notre communauté internationale de stylistes.",
      all: "Toutes les créations",
      trending: "Tendances",
      love: "Soutenir la création",
      notes: "Notes de Coupe",
      contestBannerTitle: "Concours de Style : Carthage Dream 2099",
      contestBannerDesc: "Créez une tenue fusionnant le patrimoine de Carthage et la haute couture futuriste. Le gagnant recevra une pièce unique en soie sur mesure.",
    },
    ar: {
      eyebrow: "مجلس تصميم مجتمع كرومورا",
      title: "منصة عرض الأزياء الرقمية",
      subtitle: "تصفح أرقى التصاميم المنسقة بواسطة مجتمع الدار العالمي.",
      all: "جميع المشاركات الفاخرة",
      trending: "الأكثر رواجاً",
      love: "إعجاب بالتصميم",
      notes: "ملاحظات الخياطة",
      contestBannerTitle: "مسابقة تصميم الدار: حلم قرطاج 2099",
      contestBannerDesc: "صمم زياً يدمج تراث قرطاج الخالد بالأزياء المستقبلية الفاخرة. يحصل الفائز على قطعة حريرية حصرية مصممة خصيصاً له في تونس.",
    },
  }[language];

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto space-y-12" id="community-feed-section">
      {/* Editorial Contest Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-950/40 to-amber-950/20 border border-champagne/30 rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne text-void text-[10px] font-bold tracking-widest uppercase">
            <Sparkles className="w-3 h-3" />
            House Contest
          </div>
          <h3 className="text-xl md:text-2xl font-display font-semibold text-white tracking-tight">
            {t.contestBannerTitle}
          </h3>
          <p className="text-xs text-white/70 max-w-xl font-light">
            {t.contestBannerDesc}
          </p>
        </div>
        <div className="shrink-0">
          <span className="font-display font-bold text-3xl text-champagne tracking-wider">
            15,000 TND
          </span>
          <span className="block text-[9px] uppercase tracking-widest text-white/40 text-center font-bold">
            Grand Prize Lot
          </span>
        </div>
      </div>

      {/* Grid Header & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight mt-1">
            {t.title}
          </h2>
          <p className="text-sm text-white/50">{t.subtitle}</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-lg text-xs uppercase tracking-widest transition-all ${
              activeFilter === "all"
                ? "bg-white/10 text-white font-bold"
                : "text-white/40 hover:text-white"
            }`}
          >
            {t.all}
          </button>
          <button
            onClick={() => setActiveFilter("trending")}
            className={`px-4 py-2 rounded-lg text-xs uppercase tracking-widest transition-all ${
              activeFilter === "trending"
                ? "bg-white/10 text-white font-bold"
                : "text-white/40 hover:text-white"
            }`}
          >
            {t.trending}
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedLooks.map((look) => (
          <div
            key={look.id}
            className="glass-card rounded-2xl overflow-hidden border border-white/10 flex flex-col group"
          >
            {/* Author details header */}
            <div className="p-4 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2.5">
                <img
                  src={look.authorPic || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"}
                  alt={look.authorName}
                  className="w-7 h-7 rounded-full object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="block text-xs font-semibold text-white/90">
                    {look.authorName}
                  </span>
                  <span className="block text-[9px] text-white/40 tracking-wider">
                    Chromora Stylist
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 border border-white/5">
                <span className="text-[9px] text-champagne uppercase font-bold tracking-widest">
                  {look.occasion.split(" ").slice(0, 2).join(" ")}
                </span>
              </div>
            </div>

            {/* Design Portrait Canvas */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/30">
              <img
                src={look.imageUrl}
                alt={look.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
              
              {/* Overlay Palette on canvas */}
              <div className="absolute bottom-3 left-3 flex gap-1">
                {look.palette.map((color, idx) => (
                  <div
                    key={`${color.hex}-${idx}`}
                    className="w-5 h-5 rounded-full border border-white/20 shadow-md"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-xl font-display font-medium text-white tracking-tight">
                  {look.title}
                </h3>
                <span className="text-xs text-champagne-bright font-sans block">
                  {look.occasion}
                </span>
                <p className="text-xs text-white/70 font-light leading-relaxed pt-1.5 border-t border-white/5">
                  {look.designerNotes}
                </p>
              </div>

              {/* Footer social interactive actions */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <button
                  onClick={() => handleLike(look.id)}
                  className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                    look.hasLiked ? "text-rose-400" : "text-white/50 hover:text-rose-400"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${look.hasLiked ? "fill-rose-400" : ""}`} />
                  <span>{look.likes} {t.love}</span>
                </button>

                <div className="flex items-center gap-1 text-[10px] text-white/30 uppercase font-bold tracking-wider">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Community Verified</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
