import React from "react";

export default function FloatingSocialBar() {
  return (
    <aside
      className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3 select-none"
      id="floating-social-contacts"
      aria-label="Social Media Contacts"
    >
      <div className="flex flex-col items-center gap-3.5 p-2 rounded-2xl bg-[#130924]/90 backdrop-blur-2xl border border-purple-300/30 shadow-[0_10px_35px_rgba(0,0,0,0.6),0_0_25px_rgba(168,85,247,0.25)]">
        
        {/* Instagram Button - High-Visibility Authentic Brand Styling */}
        <a
          href="https://www.instagram.com/chromoraai/"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888] flex items-center justify-center text-white shadow-[0_4px_14px_rgba(225,48,108,0.45)] hover:shadow-[0_0_20px_rgba(225,48,108,0.7)] hover:scale-110 active:scale-95 transition-all duration-300 ring-1 ring-white/30 cursor-pointer"
          aria-label="Follow Chromora on Instagram"
          id="btn-social-instagram"
        >
          {/* Instagram SVG Vector - Crisp White */}
          <svg
            className="w-5 h-5 text-white fill-current transition-transform duration-300 group-hover:scale-110 drop-shadow-sm"
            viewBox="0 0 24 24"
          >
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>

          {/* High-Contrast Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#180a2c] border border-pink-400/40 text-xs font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl">
            Instagram
          </span>
        </a>

        {/* Facebook Button - High-Visibility Official Facebook Royal Blue */}
        <a
          href="https://www.facebook.com/ChromoraAI"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-10 h-10 rounded-xl bg-[#1877F2] flex items-center justify-center text-white shadow-[0_4px_14px_rgba(24,119,242,0.45)] hover:shadow-[0_0_20px_rgba(24,119,242,0.7)] hover:scale-110 active:scale-95 transition-all duration-300 ring-1 ring-white/30 cursor-pointer"
          aria-label="Connect with Chromora on Facebook"
          id="btn-social-facebook"
        >
          {/* Facebook SVG Vector - Crisp White */}
          <svg
            className="w-5 h-5 text-white fill-current transition-transform duration-300 group-hover:scale-110 drop-shadow-sm"
            viewBox="0 0 24 24"
          >
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>

          {/* High-Contrast Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#180a2c] border border-blue-400/40 text-xs font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl">
            Facebook
          </span>
        </a>
      </div>
    </aside>
  );
}
