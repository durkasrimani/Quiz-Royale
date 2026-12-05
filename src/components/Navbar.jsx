import { Crown } from "lucide-react";

export default function Navbar({ currentScreen, onNavigateHome, onNavigateSection, onGetStarted }) {
  return (
    <header className="sticky top-0 z-30 border-b border-pink-200/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand Wordmark + Crown Icon */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="group flex items-center gap-2.5 text-left whitespace-nowrap shrink-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#EC4899] via-[#C02675] to-[#32152F] text-[#E8C47B] shadow-md shadow-pink-500/25 transition-transform duration-200 group-hover:scale-105">
            <Crown className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-editorial text-lg font-extrabold tracking-wide text-[#32152F] sm:text-xl">
            QUIZ ROYALE
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-semibold text-[#32152F]/80 md:flex"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentScreen === "home"
                ? "border-[#EC4899] text-[#C02675]"
                : "border-transparent hover:border-[#F7A8C8] hover:text-[#32152F]"
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection("categories")}
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:border-[#F7A8C8] hover:text-[#32152F]"
          >
            Categories
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection("about")}
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:border-[#F7A8C8] hover:text-[#32152F]"
          >
            About
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onGetStarted}
            className="royale-btn-pink rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
