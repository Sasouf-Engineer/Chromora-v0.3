import React, { useState } from "react";
import { Check, Zap, Sparkles, Building, Percent, ShoppingBag, HelpCircle, Coins, ArrowRight } from "lucide-react";

interface PricingSectionProps {
  currency: "TND" | "USD" | "EUR";
  language: "en" | "fr" | "ar";
  theme?: "dark" | "light";
  onNavigate: (section: string) => void;
  onEnterAtelier?: () => void;
}

export default function PricingSection({ currency, language, theme = "dark", onNavigate, onEnterAtelier }: PricingSectionProps) {
  const isLight = theme === "light";
  const [activeCategory, setActiveCategory] = useState<"b2c_subs" | "payg" | "b2b" | "bundles">("b2c_subs");
  const [bundleType, setBundleType] = useState<"b2c" | "b2b">("b2c");

  const isRtl = language === "ar";

  const getCurrencySymbol = () => {
    if (currency === "USD") return "$";
    if (currency === "EUR") return "€";
    return "DT";
  };

  const formatPrice = (tndPrice: number) => {
    if (tndPrice === 0) return "0.00";
    if (currency === "USD") {
      // 1 TND ~ 0.32 USD, rounded to elegant price points or exact math
      return (tndPrice * 0.32).toFixed(2);
    }
    if (currency === "EUR") {
      // 1 TND ~ 0.30 EUR
      return (tndPrice * 0.30).toFixed(2);
    }
    return tndPrice.toFixed(2);
  };

  // Raw pricing data uploaded as JSON
  const pricingData = {
    currency: "TND",
    currency_symbol: "DT",
    b2c: {
      subscriptions: [
        {
          id: "b2c_free",
          name: "Free",
          price: 0.0,
          billing_cycle: "monthly",
          badge: "Trial",
          description: "Ideal for exploring AI fashion capabilities.",
          features_summary: {
            image_generations_monthly: 3,
            text_calls_monthly: 50,
            saved_looks_limit: 5,
            community_publishes_monthly: 1,
            community_likes_monthly: 50
          },
          included_features: [
            "2 AI Stylist / Free Style Image Generations",
            "1 Shop the Look (Image ON) Generation",
            "50 Text-based calls (15 Shop Brands OFF, 15 Complete My Look, 10 Rate My Outfit, 10 Color Harmony)",
            "5 Saved Looks lifetime database library limit",
            "1 Community Look publish per month (Contest Entry)",
            "50 Community Likes & Ratings per month",
            "Locked: Virtual Try-On, Mimick Pose, Generate Model"
          ]
        },
        {
          id: "b2c_style_plus",
          name: "Style+",
          price: 45.99,
          billing_cycle: "monthly",
          badge: "Popular",
          description: "For fashion enthusiasts looking for continuous AI outfit styling.",
          features_summary: {
            image_generations_monthly: 70,
            text_calls_monthly: 2000,
            saved_looks_limit: 25,
            community_publishes_monthly: 2,
            community_likes_monthly: 300
          },
          included_features: [
            "30 AI Stylist / Free Style Image Generations",
            "20 Shop the Look (Image ON) Generations",
            "10 Virtual Try-On Generations",
            "5 Mimick Pose & 5 Generate Model Generations",
            "2,000 Text-based calls (500 per text feature)",
            "25 Saved Looks lifetime database library limit",
            "2 Community Look publishes per month",
            "300 Community Likes & Ratings per month",
            "Priority generation queue access"
          ]
        },
        {
          id: "b2c_pro",
          name: "Pro",
          price: 79.99,
          billing_cycle: "monthly",
          badge: "Best Value",
          description: "Maximum creative freedom for power users and creators.",
          features_summary: {
            image_generations_monthly: 150,
            text_calls_monthly: 4000,
            saved_looks_limit: 100,
            community_publishes_monthly: 5,
            community_likes_monthly: 1000
          },
          included_features: [
            "60 AI Stylist / Free Style Image Generations",
            "40 Shop the Look (Image ON) Generations",
            "25 Virtual Try-On Generations",
            "15 Mimick Pose Generations",
            "10 Generate Model Generations",
            "4,000 Text-based calls (1,000 per text feature)",
            "100 Saved Looks lifetime database library limit",
            "5 Community Look publishes per month (5x Contest Entry Advantage)",
            "1,000 Community Likes & Ratings per month",
            "Top-tier instant GPU generation pipeline"
          ]
        }
      ],
      pay_as_you_go_packs: [
        {
          id: "payg_starter",
          name: "Starter Pack",
          price: 9.27,
          image_credits: 10,
          price_per_image: 0.93,
          description: "Flexible image credits on demand.",
          included_features: [
            "10 Image Generation Credits (Flexible across AI Stylist, Try-On, Pose, Model)",
            "No monthly credit expiration",
            "Includes standard Free Tier text allowances (50 text calls/mo)",
            "Includes Free Tier library & community allowances"
          ]
        },
        {
          id: "payg_popular",
          name: "Popular Pack",
          price: 21.67,
          image_credits: 25,
          price_per_image: 0.87,
          description: "Balanced credit pack for active creators.",
          included_features: [
            "25 Image Generation Credits (Flexible across all image tools)",
            "No monthly credit expiration",
            "Includes standard Free Tier text allowances",
            "Includes Free Tier library & community allowances"
          ]
        },
        {
          id: "payg_value",
          name: "Value Pack",
          price: 46.47,
          image_credits: 60,
          price_per_image: 0.77,
          description: "Lowest cost per image generation.",
          included_features: [
            "60 Image Generation Credits (Maximum flexibility)",
            "No monthly credit expiration",
            "Best rate per credit (0.77 DT / image equivalent)",
            "Includes standard Free Tier text allowances"
          ]
        }
      ]
    },
    b2b: {
      brand_tiers: [
        {
          id: "b2b_starter",
          name: "Starter",
          price: 0.0,
          billing_cycle: "monthly",
          catalog_cap: "100 items",
          bundled_accounts: "None",
          description: "Essential entry point for boutique clothing brands. 100% Free.",
          included_features: [
            "Up to 100 apparel items indexed in AI catalog",
            "Direct outfit link integration in Shop Brands results",
            "Basic engagement & product match analytics",
            "Standard email support",
            "No bundled consumer accounts included"
          ]
        },
        {
          id: "b2b_growth",
          name: "Growth",
          price: 199.0,
          billing_cycle: "monthly",
          catalog_cap: "1,000 items",
          bundled_accounts: "1x Style+ B2C Account included",
          description: "Designed for growing fashion lines expanding catalog visibility.",
          included_features: [
            "Up to 1,000 apparel items indexed in AI catalog",
            "1x Style+ B2C Consumer Account bundled (Free exposure included)",
            "Priority indexing in AI Stylist recommendations",
            "Advanced user demographic & trend analytics dashboard",
            "Priority email & ticket support"
          ]
        },
        {
          id: "b2b_partner",
          name: "Partner",
          price: 999.0,
          billing_cycle: "monthly",
          catalog_cap: "Uncapped",
          bundled_accounts: "2x Pro B2C Accounts included",
          description: "Enterprise-level partnership with custom integration and dedicated support.",
          included_features: [
            "Uncapped item catalog indexing",
            "2x Pro B2C Consumer Accounts bundled (Free total exposure included)",
            "Custom API & webhook integration for real-time inventory sync",
            "Dedicated account manager & 24/7 priority SLA support",
            "Real-time consumer style preference & competitive placement insights",
            "Featured placement in Community Monthly Contests"
          ]
        }
      ]
    },
    discounted_bundles: {
      notice: "Special discounted rate per month with smaller effective prices than standalone monthly rates",
      b2c_annual_bundles: [
        {
          id: "bundle_b2c_style_plus_annual",
          name: "Style+ Annual Pass",
          original_monthly_price: 45.99,
          effective_monthly_price: 36.99,
          annual_billing_total: 443.88,
          discount_percentage: 19.5,
          savings_per_year: 108.0,
          billing_cycle: "annually",
          description: "Save ~20% with annual billing on Style+.",
          included_features: [
            "All Style+ Tier features (70 Image Gens/mo, 2,000 Text calls/mo, 25 Saved Looks)",
            "Effective monthly rate of 36.99 DT (Save 108 DT/year)",
            "Early access to new AI styling feature betas",
            "Single annual payment of 443.88 DT"
          ]
        },
        {
          id: "bundle_b2c_pro_annual",
          name: "Pro Annual Pass",
          original_monthly_price: 79.99,
          effective_monthly_price: 63.99,
          annual_billing_total: 767.88,
          discount_percentage: 20.0,
          savings_per_year: 192.0,
          billing_cycle: "annually",
          description: "Save 20% with annual billing on Pro.",
          included_features: [
            "All Pro Tier features (150 Image Gens/mo, 4,000 Text calls/mo, 100 Saved Looks)",
            "Effective monthly rate of 63.99 DT (Save 192 DT/year)",
            "5x Monthly Community Contest publish allowance",
            "VIP fast-track generation speed & beta features",
            "Single annual payment of 767.88 DT"
          ]
        },
        {
          id: "bundle_b2c_creator_combo",
          name: "Pro Creator Combo (Quarterly)",
          original_quarterly_price: 239.97,
          discounted_quarterly_price: 199.0,
          effective_monthly_price: 66.33,
          billing_cycle: "quarterly",
          description: "Quarterly bundle providing Pro perks plus extra generation buffer.",
          included_features: [
            "Full Pro Tier monthly privileges",
            "25 Bonus PAYG Image Credits per quarter (never expire)",
            "Effective monthly rate of 66.33 DT (Save 40.97 DT per quarter)",
            "Exclusive Creator Profile Badge in Community feed"
          ]
        }
      ],
      b2b_annual_bundles: [
        {
          id: "bundle_b2b_starter_annual",
          name: "Starter Brand (Free Tier)",
          original_monthly_price: 0.0,
          effective_monthly_price: 0.0,
          annual_billing_total: 0.0,
          savings_per_year: 0.0,
          billing_cycle: "annually",
          description: "Free permanent tier for boutique brands starting on Maison Chromora.",
          included_features: [
            "All Starter B2B Tier features (100 item catalog cap)",
            "100% Free - No credit card required",
            "Direct outfit link integration in Shop Brands results",
            "Instant onboarding"
          ]
        },
        {
          id: "bundle_b2b_growth_annual",
          name: "Growth Brand Annual Pass",
          original_monthly_price: 199.0,
          effective_monthly_price: 159.0,
          annual_billing_total: 1908.0,
          savings_per_year: 480.0,
          billing_cycle: "annually",
          description: "Save over 480 DT per year on Growth tier.",
          included_features: [
            "All Growth B2B Tier features (1,000 item catalog cap + 1x Style+ account bundled)",
            "Effective monthly rate of 159.00 DT (Save 480 DT/year)",
            "Free quarterly catalog optimization consultation",
            "Billed annually at 1,908.00 DT"
          ]
        },
        {
          id: "bundle_b2b_partner_annual",
          name: "Partner Enterprise Annual Pass",
          original_monthly_price: 999.0,
          effective_monthly_price: 799.0,
          annual_billing_total: 9588.0,
          savings_per_year: 2400.0,
          billing_cycle: "annually",
          description: "Enterprise annual package with maximum pricing efficiency.",
          included_features: [
            "All Partner B2B Tier features (Uncapped catalog + 2x Pro accounts bundled)",
            "Effective monthly rate of 799.00 DT (Save 2,400 DT/year)",
            "Custom SLA agreement & dedicated technical engineer",
            "Quarterly fashion AI trend forecast report",
            "Billed annually at 9,588.00 DT"
          ]
        }
      ]
    }
  };

  const t = {
    en: {
      subTitle: "Take Your Place in the House",
      subDesc: "Select from our structured membership tiers, flexible credit packs, or integrated enterprise packages designed specifically for consumers and premium fashion labels.",
      tabSubs: "Consumer Subscriptions",
      tabPayg: "Pay-As-You-Go",
      tabB2B: "Brand Catalog Tiers",
      tabBundles: "Special Bundles",
      b2cBundles: "Consumer Passes",
      b2bBundles: "Brand Annual Passes",
      perMonth: "month",
      perPack: "pack",
      billingCycle: "billed monthly",
      saveYear: "Save per year",
      originalVal: "original",
      effectiveVal: "effective rate",
      selectBtn: "Select Tier",
      contactBtn: "Contact House of Chromora"
    },
    fr: {
      subTitle: "Rejoignez la Maison Chromora",
      subDesc: "Choisissez parmi nos abonnements structurés, packs de crédits flexibles ou solutions professionnelles conçues pour les marques de mode.",
      tabSubs: "Abonnements Particuliers",
      tabPayg: "Crédits à la carte",
      tabB2B: "Abonnements Marques",
      tabBundles: "Packs Économiques",
      b2cBundles: "Abonnements Annuels",
      b2bBundles: "Abonnements Annuels Marques",
      perMonth: "mois",
      perPack: "pack",
      billingCycle: "facturé mensuellement",
      saveYear: "Économie par an",
      originalVal: "original",
      effectiveVal: "tarif effectif",
      selectBtn: "Sélectionner",
      contactBtn: "Contacter la Maison"
    },
    ar: {
      subTitle: "اتخذ مكانك في دار كرومورا",
      subDesc: "اختر من بين مستويات العضوية المنظمة، أو حزم الرصيد المرنة، أو الباقات المخصصة لعلامات الأزياء الفاخرة.",
      tabSubs: "اشتراكات الأفراد",
      tabPayg: "الدفع حسب الاستخدام",
      tabB2B: "باقات العلامات التجارية",
      tabBundles: "الباقات والعروض الخاصة",
      b2cBundles: "باقات الأفراد السنوية",
      b2bBundles: "الباقات السنوية للعلامات",
      perMonth: "شهرياً",
      perPack: "حزمة",
      billingCycle: "فاتورة شهرية",
      saveYear: "توفير سنوي",
      originalVal: "الأصلي",
      effectiveVal: "السعر الفعلي",
      selectBtn: "اختر الباقة",
      contactBtn: "اتصل بدار كرومورا"
    }
  };

  const currLang = t[language] || t.en;

  return (
    <div className="space-y-12">
      {/* Category Tab Selector with Gold and Purple design */}
      <div className={`flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto p-1.5 rounded-2xl border ${
        isLight ? "bg-black/[0.04] border-black/15" : "bg-purple-950/30 border-purple-900/40"
      }`} id="pricing-category-tabs">
        <button
          onClick={() => setActiveCategory("b2c_subs")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
            activeCategory === "b2c_subs"
              ? (isLight ? "bg-black text-white font-bold shadow-md" : "bg-amber-400 text-neutral-950 font-bold shadow-[0_0_15px_rgba(251,191,36,0.3)]")
              : (isLight ? "text-neutral-700 hover:text-black hover:bg-black/5" : "text-purple-200 hover:text-white hover:bg-purple-900/30")
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{currLang.tabSubs}</span>
        </button>

        <button
          onClick={() => setActiveCategory("payg")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
            activeCategory === "payg"
              ? (isLight ? "bg-black text-white font-bold shadow-md" : "bg-amber-400 text-neutral-950 font-bold shadow-[0_0_15px_rgba(251,191,36,0.3)]")
              : (isLight ? "text-neutral-700 hover:text-black hover:bg-black/5" : "text-purple-200 hover:text-white hover:bg-purple-900/30")
          }`}
        >
          <Coins className="w-3.5 h-3.5 shrink-0" />
          <span>{currLang.tabPayg}</span>
        </button>

        <button
          onClick={() => setActiveCategory("b2b")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
            activeCategory === "b2b"
              ? (isLight ? "bg-black text-white font-bold shadow-md" : "bg-amber-400 text-neutral-950 font-bold shadow-[0_0_15px_rgba(251,191,36,0.3)]")
              : (isLight ? "text-neutral-700 hover:text-black hover:bg-black/5" : "text-purple-200 hover:text-white hover:bg-purple-900/30")
          }`}
        >
          <Building className="w-3.5 h-3.5 shrink-0" />
          <span>{currLang.tabB2B}</span>
        </button>

        <button
          onClick={() => setActiveCategory("bundles")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
            activeCategory === "bundles"
              ? (isLight ? "bg-black text-white font-bold shadow-md" : "bg-amber-400 text-neutral-950 font-bold shadow-[0_0_15px_rgba(251,191,36,0.3)]")
              : (isLight ? "text-neutral-700 hover:text-black hover:bg-black/5" : "text-purple-200 hover:text-white hover:bg-purple-900/30")
          }`}
        >
          <Percent className="w-3.5 h-3.5 shrink-0" />
          <span>{currLang.tabBundles}</span>
        </button>
      </div>

      {/* RENDER B2C SUBSCRIPTIONS */}
      {activeCategory === "b2c_subs" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch animate-fadeIn">
          {pricingData.b2c.subscriptions.map((sub) => {
            const isPopular = sub.badge === "Popular" || sub.badge === "Best Value";
            return (
              <div
                key={sub.id}
                style={{ overflow: "visible" }}
                className={`glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6 relative transition-all duration-300 ${
                  isPopular 
                    ? (isLight ? "border-2 border-black bg-white shadow-lg lg:scale-105" : "border-2 border-amber-400 bg-purple-950/20 shadow-[0_0_30px_rgba(245,158,11,0.15)] lg:scale-105")
                    : (isLight ? "border border-black/10 bg-white/70" : "border border-purple-900/40 bg-purple-950/10")
                }`}
              >
                {sub.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono ${
                      isLight ? "bg-black text-white" : "bg-amber-400 text-neutral-950"
                    }`}>
                      {sub.badge}
                    </span>
                  </div>
                )}

                <div className="space-y-4 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-display font-bold text-white tracking-wide uppercase break-words min-w-0">{sub.name}</h3>
                  </div>
                  <p className="text-xs text-purple-200/60 font-light break-words min-w-0">{sub.description}</p>
                  
                  <div className="pt-2 border-b border-purple-900/20 pb-4 min-w-0">
                    <div className="flex items-baseline gap-1.5 flex-wrap min-w-0">
                      <span className="text-4xl font-display font-light text-white tracking-tight shrink-0">
                        {formatPrice(sub.price)}
                      </span>
                      <span className="text-xs text-purple-300/60 font-mono tracking-widest uppercase whitespace-nowrap shrink-0">
                        {getCurrencySymbol()} / {currLang.perMonth}
                      </span>
                    </div>
                    <span className="text-[10px] text-purple-300/45 font-mono lowercase block mt-1 break-words min-w-0">
                      {currLang.billingCycle}
                    </span>
                  </div>

                  <ul className="space-y-3 pt-2 text-purple-100/80 text-xs font-light break-words min-w-0">
                    {sub.included_features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed break-words min-w-0">
                        <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 select-none ${isLight ? "text-black" : "text-amber-400"}`} />
                        <span className="break-words min-w-0">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onEnterAtelier ? onEnterAtelier() : onNavigate("workspace")}
                  className={`w-full py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                    isPopular
                      ? (isLight ? "bg-black hover:bg-neutral-800 text-white shadow-md" : "bg-amber-400 hover:bg-amber-300 text-neutral-950 shadow-[0_0_15px_rgba(251,191,36,0.2)]")
                      : (isLight ? "bg-black/5 hover:bg-black/10 text-neutral-900 border border-black/15" : "bg-purple-950/40 hover:bg-purple-900/50 text-white border border-purple-800/40 hover:border-amber-400/40")
                  }`}
                >
                  {currLang.selectBtn}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* RENDER PAY AS YOU GO PACKS */}
      {activeCategory === "payg" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch animate-fadeIn">
          {pricingData.b2c.pay_as_you_go_packs.map((pack) => (
            <div
              key={pack.id}
              className={`glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6 border ${
                isLight ? "border-black/10 bg-white/70" : "border border-purple-900/40 bg-purple-950/15"
              }`}
            >
              <div className="space-y-4 min-w-0">
                <div className="flex justify-between items-start">
                  <div className="min-w-0">
                    <h3 className="text-xl font-display font-bold text-white tracking-wide uppercase break-words min-w-0">{pack.name}</h3>
                    <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border mt-1 inline-block break-words min-w-0 ${
                      isLight ? "text-neutral-900 bg-black/5 border-black/15" : "text-amber-400 bg-amber-950/40 border-amber-500/30"
                    }`}>
                      {pack.image_credits} Image Credits
                    </span>
                  </div>
                </div>
                <p className="text-xs text-purple-200/60 font-light break-words min-w-0">{pack.description}</p>
                
                <div className="pt-2 border-b border-purple-900/20 pb-4 min-w-0">
                  <div className="flex items-baseline gap-1.5 flex-wrap min-w-0">
                    <span className="text-4xl font-display font-light text-white tracking-tight shrink-0">
                      {formatPrice(pack.price)}
                    </span>
                    <span className="text-xs text-purple-300/60 font-mono tracking-widest uppercase whitespace-nowrap shrink-0">
                      {getCurrencySymbol()} / {currLang.perPack}
                    </span>
                  </div>
                  <span className="text-[10px] text-purple-300/45 font-mono lowercase block mt-1 break-words min-w-0">
                    Equivalent to {formatPrice(pack.price_per_image)} {getCurrencySymbol()} per credit
                  </span>
                </div>

                <ul className="space-y-3 pt-2 text-purple-100/80 text-xs font-light break-words min-w-0">
                  {pack.included_features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed break-words min-w-0">
                      <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 select-none ${isLight ? "text-black" : "text-amber-400"}`} />
                      <span className="break-words min-w-0">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onEnterAtelier ? onEnterAtelier() : onNavigate("workspace")}
                className={`w-full py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                  isLight 
                    ? "bg-black text-white hover:bg-neutral-800 shadow-sm" 
                    : "bg-purple-950/40 hover:bg-purple-900/50 text-white border border-purple-800/40 hover:border-amber-400/40"
                }`}
              >
                Buy {pack.name}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* RENDER B2B BRAND TIERS */}
      {activeCategory === "b2b" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch animate-fadeIn">
          {pricingData.b2b.brand_tiers.map((tier) => {
            const isPartner = tier.id === "b2b_partner";
            return (
              <div
                key={tier.id}
                style={{ overflow: "visible" }}
                className={`glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6 relative transition-all duration-300 ${
                  isPartner 
                    ? (isLight ? "border-2 border-black bg-white shadow-lg lg:scale-105" : "border-2 border-amber-400 bg-purple-950/20 shadow-[0_0_35px_rgba(245,158,11,0.15)] lg:scale-105")
                    : (isLight ? "border border-black/10 bg-white/70" : "border border-purple-900/40 bg-purple-950/15")
                }`}
              >
                {isPartner && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono ${
                      isLight ? "bg-black text-white" : "bg-amber-400 text-neutral-950"
                    }`}>
                      Recommended Partner
                    </span>
                  </div>
                )}

                <div className="space-y-4 min-w-0">
                  <div className="min-w-0">
                    <h3 className="text-xl font-display font-bold text-white tracking-wide uppercase break-words min-w-0">{tier.name}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-1 min-w-0">
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded break-words min-w-0 border ${
                        isLight ? "bg-black/5 text-neutral-800 border-black/15" : "bg-purple-900/60 text-purple-200 border-purple-700/30"
                      }`}>
                        Limit: {tier.catalog_cap}
                      </span>
                      {tier.bundled_accounts !== "None" && (
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded break-words min-w-0 border ${
                          isLight ? "bg-black/5 text-neutral-800 border-black/15" : "bg-amber-950/50 text-amber-300 border-amber-500/30"
                        }`}>
                          Bundled: {tier.bundled_accounts}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-xs text-purple-200/60 font-light break-words min-w-0">{tier.description}</p>
                  
                  <div className="pt-2 border-b border-purple-900/20 pb-4 min-w-0">
                    <div className="flex items-baseline gap-1.5 flex-wrap min-w-0">
                      <span className="text-4xl font-display font-light text-white tracking-tight shrink-0">
                        {formatPrice(tier.price)}
                      </span>
                      <span className="text-xs text-purple-300/60 font-mono tracking-widest uppercase whitespace-nowrap shrink-0">
                        {getCurrencySymbol()} / {currLang.perMonth}
                      </span>
                    </div>
                    <span className="text-[10px] text-purple-300/45 font-mono lowercase block mt-1 break-words min-w-0">
                      {currLang.billingCycle}
                    </span>
                  </div>

                  <ul className="space-y-3 pt-2 text-purple-100/80 text-xs font-light break-words min-w-0">
                    {tier.included_features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed break-words min-w-0">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 select-none text-amber-400" />
                        <span className="break-words min-w-0">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onNavigate("brandPortal")}
                  className={`w-full py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                    isPartner
                      ? (isLight ? "bg-black hover:bg-neutral-800 text-white shadow-md" : "bg-amber-400 hover:bg-amber-300 text-neutral-950 shadow-[0_0_15px_rgba(251,191,36,0.2)]")
                      : (isLight ? "bg-black/5 hover:bg-black/10 text-neutral-900 border border-black/15" : "bg-purple-950/40 hover:bg-purple-900/50 text-white border border-purple-800/40 hover:border-amber-400/40")
                  }`}
                >
                  {tier.name === "Partner" ? currLang.contactBtn : currLang.selectBtn}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* RENDER DISCOUNTED BUNDLES */}
      {activeCategory === "bundles" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Internal Bundle Sub-Switcher */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setBundleType("b2c")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                bundleType === "b2c"
                  ? (isLight ? "bg-black text-white border border-black shadow-sm" : "bg-purple-900/80 text-amber-300 border border-amber-500/30")
                  : (isLight ? "bg-black/5 text-neutral-700 hover:text-black hover:bg-black/10" : "bg-purple-950/20 text-purple-300 hover:text-white")
              }`}
            >
              {currLang.b2cBundles}
            </button>
            <button
              onClick={() => setBundleType("b2b")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                bundleType === "b2b"
                  ? (isLight ? "bg-black text-white border border-black shadow-sm" : "bg-purple-900/80 text-amber-300 border border-amber-500/30")
                  : (isLight ? "bg-black/5 text-neutral-700 hover:text-black hover:bg-black/10" : "bg-purple-950/20 text-purple-300 hover:text-white")
              }`}
            >
              {currLang.b2bBundles}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
            {bundleType === "b2c" ? (
              // B2C ANNUAL BUNDLES
              pricingData.discounted_bundles.b2c_annual_bundles.map((bundle) => {
                const discountText = "discount_percentage" in bundle ? `${bundle.discount_percentage}% OFF` : "SAVE BIG";
                return (
                  <div
                    key={bundle.id}
                    style={{ overflow: "visible" }}
                    className={`glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6 relative transition-all duration-300 ${
                      isLight 
                        ? "border border-black/10 bg-white/80 shadow-md" 
                        : "border border-amber-500/30 bg-purple-950/10 shadow-[0_0_20px_rgba(245,158,11,0.05)]"
                    }`}
                  >
                    <div className="absolute -top-3 right-3">
                      <span className={`text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                        isLight ? "bg-black text-white border-black/20" : "bg-amber-400 text-neutral-950 border border-amber-500/20"
                      }`}>
                        {discountText}
                      </span>
                    </div>

                    <div className="space-y-4 min-w-0">
                      <div className="min-w-0">
                        <h3 className="text-lg font-display font-bold text-white tracking-wide uppercase break-words min-w-0">{bundle.name}</h3>
                        <p className="text-[10px] text-purple-300/60 font-mono">Cycle: {bundle.billing_cycle}</p>
                      </div>
                      <p className="text-xs text-purple-200/60 font-light break-words min-w-0">{bundle.description}</p>
                      
                      <div className="pt-2 border-b border-purple-900/20 pb-4 space-y-1 min-w-0">
                        <div className="flex items-baseline gap-1.5 flex-wrap min-w-0">
                          <span className="text-3xl font-display font-bold text-white tracking-tight shrink-0">
                            {formatPrice(bundle.effective_monthly_price)}
                          </span>
                          <span className="text-xs text-purple-300/60 font-mono uppercase whitespace-nowrap shrink-0">
                            {getCurrencySymbol()} / month
                          </span>
                        </div>
                        <div className="flex flex-col text-[10px] font-mono text-purple-300/40 min-w-0 break-words">
                          <span>{currLang.originalVal}: {formatPrice(bundle.original_monthly_price || bundle.original_quarterly_price ? (bundle.original_monthly_price || (bundle.original_quarterly_price! / 3)) : 0)} {getCurrencySymbol()}/mo</span>
                          {"annual_billing_total" in bundle && (
                            <span>Billed annually: {formatPrice(bundle.annual_billing_total)} {getCurrencySymbol()}</span>
                          )}
                          {"discounted_quarterly_price" in bundle && (
                            <span>Billed quarterly: {formatPrice(bundle.discounted_quarterly_price)} {getCurrencySymbol()}</span>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-3 pt-2 text-purple-100/80 text-xs font-light break-words min-w-0">
                        {bundle.included_features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed break-words min-w-0">
                            <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 select-none ${isLight ? "text-black" : "text-amber-400"}`} />
                            <span className="break-words min-w-0">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => onEnterAtelier ? onEnterAtelier() : onNavigate("workspace")}
                      className={`w-full py-3 rounded-xl text-xs uppercase tracking-wider font-bold shadow-md transition-all duration-300 cursor-pointer ${
                        isLight 
                          ? "bg-black hover:bg-neutral-800 text-white" 
                          : "bg-amber-400 hover:bg-amber-300 text-neutral-950"
                      }`}
                    >
                      Subscribe to Annual Pass
                    </button>
                  </div>
                );
              })
            ) : (
              // B2B ANNUAL BUNDLES
              pricingData.discounted_bundles.b2b_annual_bundles.map((bundle) => {
                return (
                  <div
                    key={bundle.id}
                    style={{ overflow: "visible" }}
                    className={`glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6 relative transition-all duration-300 ${
                      isLight 
                        ? "border border-black/10 bg-white/80 shadow-md" 
                        : "border border-amber-500/30 bg-purple-950/10 shadow-[0_0_20px_rgba(245,158,11,0.05)]"
                    }`}
                  >
                    <div className="absolute -top-3 right-3">
                      <span className={`text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                        isLight ? "bg-black text-white border-black/20" : "bg-amber-400 text-neutral-950 border border-amber-500/20"
                      }`}>
                        SAVE {formatPrice(bundle.savings_per_year)} {getCurrencySymbol()}/YR
                      </span>
                    </div>

                    <div className="space-y-4 min-w-0">
                      <div className="min-w-0">
                        <h3 className="text-lg font-display font-bold text-white tracking-wide uppercase break-words min-w-0">{bundle.name}</h3>
                        <p className="text-[10px] text-purple-300/60 font-mono">Cycle: {bundle.billing_cycle}</p>
                      </div>
                      <p className="text-xs text-purple-200/60 font-light break-words min-w-0">{bundle.description}</p>
                      
                      <div className="pt-2 border-b border-purple-900/20 pb-4 space-y-1 min-w-0">
                        <div className="flex items-baseline gap-1.5 flex-wrap min-w-0">
                          <span className="text-3xl font-display font-bold text-white tracking-tight shrink-0">
                            {formatPrice(bundle.effective_monthly_price)}
                          </span>
                          <span className="text-xs text-purple-300/60 font-mono uppercase whitespace-nowrap shrink-0">
                            {getCurrencySymbol()} / month
                          </span>
                        </div>
                        <div className="flex flex-col text-[10px] font-mono text-purple-300/40 min-w-0 break-words">
                          <span>{currLang.originalVal}: {formatPrice(bundle.original_monthly_price)} {getCurrencySymbol()}/mo</span>
                          <span>Billed annually: {formatPrice(bundle.annual_billing_total)} {getCurrencySymbol()}</span>
                        </div>
                      </div>

                      <ul className="space-y-3 pt-2 text-purple-100/80 text-xs font-light break-words min-w-0">
                        {bundle.included_features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed break-words min-w-0">
                            <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 select-none ${isLight ? "text-black" : "text-amber-400"}`} />
                            <span className="break-words min-w-0">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => onNavigate("brandPortal")}
                      className={`w-full py-3 rounded-xl text-xs uppercase tracking-wider font-bold shadow-md transition-all duration-300 cursor-pointer ${
                        isLight 
                          ? "bg-black hover:bg-neutral-800 text-white" 
                          : "bg-amber-400 hover:bg-amber-300 text-neutral-950"
                      }`}
                    >
                      {bundle.name.includes("Partner") ? currLang.contactBtn : "Select Annual Plan"}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
