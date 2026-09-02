import React, { useState } from "react";
import { X, Sparkles, User, Mail, ShieldCheck, HelpCircle } from "lucide-react";
import { UserProfile } from "../types";

interface AuthModalProps {
  isOpen: boolean;
  initialMode: "login" | "signup";
  onClose: () => void;
  onAuthSuccess: (user: UserProfile) => void;
  currency: "TND" | "USD" | "EUR";
  language: "en" | "fr" | "ar";
}

export default function AuthModal({
  isOpen,
  initialMode,
  onClose,
  onAuthSuccess,
  currency,
  language,
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [preferredLang, setPreferredLang] = useState<"en" | "fr" | "ar">(language);
  const [preferredCurr, setPreferredCurr] = useState<"TND" | "USD" | "EUR">(currency);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(language === "ar" ? "يرجى ملء جميع الحقول المطلوبة." : "Please fill out all required fields.");
      return;
    }

    if (mode === "signup" && !fullName) {
      setError(language === "ar" ? "يرجى إدخال اسمك الكامل." : "Please provide your full name.");
      return;
    }

    // Direct authentic luxury simulation session
    const finalName = mode === "signup" ? fullName : email.split("@")[0].toUpperCase();
    const mockUser: UserProfile = {
      email,
      fullName: finalName,
      language: preferredLang,
      currency: preferredCurr,
    };

    onAuthSuccess(mockUser);
    onClose();
  };

  const t = {
    en: {
      loginTitle: "Welcome Back",
      signupTitle: "Create Account",
      loginSubtitle: "Log in to access your StylistSuite.",
      signupSubtitle: "Join Chromora and step into the atelier.",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      passLabel: "Access Secret Passphrase",
      langLabel: "Atelier Language",
      currLabel: "Boutique Currency",
      submitLogin: "Enter the Maison",
      submitSignup: "Begin Designing",
      switchSignup: "Don't have an account? Sign Up",
      switchLogin: "Already have an account? Login",
    },
    fr: {
      loginTitle: "Bon Retour",
      signupTitle: "Créer un Compte",
      loginSubtitle: "Connectez-vous pour accéder à votre StylistSuite.",
      signupSubtitle: "Rejoignez Chromora et entrez dans l'atelier.",
      nameLabel: "Nom Complet",
      emailLabel: "Adresse Email",
      passLabel: "Mot de Passe de l'Atelier",
      langLabel: "Langue de l'Atelier",
      currLabel: "Devise de la Boutique",
      submitLogin: "Entrer dans la Maison",
      submitSignup: "Commencer à Créer",
      switchSignup: "Vous n'avez pas de compte ? S'inscrire",
      switchLogin: "Déjà membre ? Se connecter",
    },
    ar: {
      loginTitle: "مرحباً بعودتك",
      signupTitle: "إنشاء حساب جديد",
      loginSubtitle: "سجل الدخول للوصول إلى جناح المصمم الخاص بك.",
      signupSubtitle: "انضم إلى كرومورا واخطُ خطوتك الأولى في الأتيليه.",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني",
      passLabel: "كلمة مرور الدخول",
      langLabel: "لغة الأتيليه المفضلة",
      currLabel: "عملة المتجر",
      submitLogin: "دخول الدار الراقية",
      submitSignup: "بدء التصميم الإبداعي",
      switchSignup: "ليس لديك حساب؟ سجل الآن",
      switchLogin: "لديك حساب بالفعل؟ تسجيل الدخول",
    },
  }[language];

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      id="auth-modal-overlay"
    >
      <div
        className="relative bg-[#0d0a18]/90 backdrop-blur-xl border border-white/15 rounded-2xl w-full max-w-md p-8 shadow-2xl shadow-purple-950/30 animate-fade-in-scale max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        id="auth-modal-content"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors p-1 rounded-full hover:bg-white/5"
          id="btn-close-auth-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-champagne/10 border border-champagne/30 text-champagne mb-3">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-display font-bold text-white mb-1.5" id="auth-modal-title">
            {mode === "login" ? t.loginTitle : t.signupTitle}
          </h2>
          <p className="text-sm text-white/60 font-sans" id="auth-modal-subtitle">
            {mode === "login" ? t.loginSubtitle : t.signupSubtitle}
          </p>
        </div>

        {/* Form Validation Error Alert */}
        {error && (
          <div className="bg-red-950/40 border border-red-500/30 text-red-300 text-xs py-2 px-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4" id="auth-form">
          {mode === "signup" && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-champagne-bright mb-1.5">
                {t.nameLabel}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Yasmine Ben-Ali"
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/20 focus:border-champagne/50 focus:bg-white/10 transition-all focus:outline-none"
                  id="auth-input-name"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs uppercase tracking-widest text-champagne-bright mb-1.5">
              {t.emailLabel}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="couture@chromora-ai.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/20 focus:border-champagne/50 focus:bg-white/10 transition-all focus:outline-none"
                id="auth-input-email"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-champagne-bright mb-1.5">
              {t.passLabel}
            </label>
            <div className="relative">
              <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/20 focus:border-champagne/50 focus:bg-white/10 transition-all focus:outline-none"
                id="auth-input-password"
              />
            </div>
          </div>

          {mode === "signup" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-champagne-bright mb-1.5">
                  {t.langLabel}
                </label>
                <select
                  value={preferredLang}
                  onChange={(e) => setPreferredLang(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none focus:border-champagne/50"
                  id="auth-select-lang"
                >
                  <option value="en" className="bg-[#1a1633]">English</option>
                  <option value="fr" className="bg-[#1a1633]">Français</option>
                  <option value="ar" className="bg-[#1a1633]">العربية</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-champagne-bright mb-1.5">
                  {t.currLabel}
                </label>
                <select
                  value={preferredCurr}
                  onChange={(e) => setPreferredCurr(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none focus:border-champagne/50"
                  id="auth-select-curr"
                >
                  <option value="TND" className="bg-[#1a1633]">TND (د.ت)</option>
                  <option value="USD" className="bg-[#1a1633]">USD ($)</option>
                  <option value="EUR" className="bg-[#1a1633]">EUR (€)</option>
                </select>
              </div>
            </div>
          )}

          {/* Luxury CTA Button */}
          <button
            type="submit"
            className="w-full btn-luxury font-display py-3 text-center rounded-lg mt-2 text-sm"
            id="btn-auth-submit"
          >
            {mode === "login" ? t.submitLogin : t.submitSignup}
          </button>
        </form>

        {/* Toggle Mode Link */}
        <p className="text-center text-sm text-white/50 mt-6 font-sans">
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-champagne hover:text-champagne-bright font-medium underline underline-offset-4 transition-colors"
            id="btn-toggle-auth-mode"
          >
            {mode === "login" ? t.switchSignup : t.switchLogin}
          </button>
        </p>
      </div>
    </div>
  );
}
