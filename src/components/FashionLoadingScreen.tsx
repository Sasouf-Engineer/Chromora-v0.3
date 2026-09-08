import React, { useState, useEffect } from "react";

interface FashionLoadingScreenProps {
  onComplete?: () => void;
  durationMs?: number;
  theme?: "dark" | "light";
}

export default function FashionLoadingScreen({
  onComplete,
  durationMs = 3000,
  theme = "dark",
}: FashionLoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    let animationFrameId: number;

    const updateLoader = (now: number) => {
      const elapsed = now - startTime;
      const currentProgress = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(currentProgress);

      if (elapsed < durationMs) {
        animationFrameId = requestAnimationFrame(updateLoader);
      } else {
        setIsFadingOut(true);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 500);
      }
    };

    animationFrameId = requestAnimationFrame(updateLoader);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [durationMs, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070110] transition-opacity duration-500 ease-out select-none ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
      }`}
      id="fashion-loading-screen"
      role="status"
      aria-label="Loading"
    >
      {/* Centered Minimalist Fashion Logo & Elegant Loader */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Ambient Subtle Pulsing Glow */}
        <div className="absolute w-56 h-56 rounded-full bg-purple-600/20 blur-3xl animate-pulse pointer-events-none" />

        {/* Outer Circular Aura */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-purple-500/20 flex items-center justify-center shadow-[0_0_40px_rgba(147,51,234,0.25)] bg-[#110521]/60 backdrop-blur-md">
          {/* Rotating Progress Arc / Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="rgba(255, 255, 255, 0.06)"
              strokeWidth="2"
            />
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="rgba(192, 132, 252, 0.85)"
              strokeWidth="2.5"
              strokeDasharray={289}
              strokeDashoffset={289 - (289 * progress) / 100}
              strokeLinecap="round"
              className="transition-all duration-75 ease-out"
            />
          </svg>

          {/* Maison Logo */}
          <img
            src={theme === "light" ? "/1.png" : "/Logo.png"}
            alt="Chromora Logo"
            className={`w-14 h-14 sm:w-16 sm:h-16 object-contain animate-pulse ${
              theme === "light" ? "drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]" : "drop-shadow-[0_0_20px_rgba(168,85,247,0.7)]"
            }`}
          />
        </div>

        {/* Minimalist Linear Progress Accent Bar (Pure line, no text, no icons) */}
        <div className="w-36 sm:w-44 h-[2px] bg-white/10 rounded-full overflow-hidden mt-10 relative">
          <div
            className="h-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.9)] transition-all duration-75 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
