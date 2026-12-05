import { ArrowRight, Coffee, Globe, Terminal } from "lucide-react";

const CATEGORY_VISUALS = {
  java: {
    wrapperClass: "royale-cat-pink-plum",
    surfaceStyle:
      "linear-gradient(155deg, rgba(50, 21, 47, 0.96) 0%, rgba(122, 24, 78, 0.94) 55%, rgba(192, 38, 117, 0.9) 100%)",
    iconBgClass: "bg-[#E8C47B]/15 text-[#E8C47B] border border-[#E8C47B]/35",
    textClass: "text-white",
    subtextClass: "text-pink-100/85",
    metaClass: "text-[#E8C47B]",
    dividerClass: "border-white/15",
    buttonClass:
      "bg-gradient-to-r from-[#F7A8C8] via-[#EC4899] to-[#E8C47B] text-[#32152F] font-bold hover:brightness-105 shadow-lg shadow-pink-900/30",
    Icon: Coffee,
  },
  python: {
    wrapperClass: "royale-cat-pink-purple",
    surfaceStyle:
      "linear-gradient(155deg, rgba(71, 20, 74, 0.95) 0%, rgba(140, 31, 118, 0.92) 55%, rgba(236, 72, 153, 0.88) 100%)",
    iconBgClass: "bg-white/15 text-[#FFF0F5] border border-pink-200/40",
    textClass: "text-white",
    subtextClass: "text-pink-50/90",
    metaClass: "text-[#F7A8C8]",
    dividerClass: "border-white/20",
    buttonClass:
      "bg-white text-[#32152F] font-bold hover:bg-[#FFF0F5] shadow-lg shadow-purple-950/25",
    Icon: Terminal,
  },
  "general-knowledge": {
    wrapperClass: "royale-cat-pink-gold",
    surfaceStyle:
      "linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 240, 245, 0.96) 58%, rgba(253, 232, 240, 0.95) 100%)",
    iconBgClass:
      "bg-gradient-to-br from-[#EC4899] to-[#E8C47B] text-white shadow-md shadow-pink-300/40",
    textClass: "text-[#32152F]",
    subtextClass: "text-[#32152F]/75",
    metaClass: "text-[#C02675]",
    dividerClass: "border-[#EC4899]/15",
    buttonClass: "royale-btn-pink font-bold",
    Icon: Globe,
  },
};

export default function CategoryCard({ category, isSelected, onSelectCategory, onStartCategory }) {
  const visual = CATEGORY_VISUALS[category.id] || CATEGORY_VISUALS.java;
  const IconComponent = visual.Icon;

  return (
    <article
      className={`royale-category-card ${visual.wrapperClass} ${
        isSelected ? "ring-4 ring-[#E8C47B]/60" : ""
      }`}
    >
      <div
        onClick={() => onSelectCategory(category.id)}
        style={{ background: visual.surfaceStyle }}
        className="flex h-full cursor-pointer flex-col justify-between rounded-[22.5px] p-7"
      >
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div
              className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${visual.iconBgClass}`}
            >
              <IconComponent className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className={`font-tabular text-xs font-semibold ${visual.metaClass}`}>
              {category.questionCount} Questions · {category.durationMinutes} Min
            </span>
          </div>

          <h3 className={`font-editorial text-2xl font-bold tracking-tight ${visual.textClass}`}>
            {category.name}
          </h3>
          <p className={`mt-3 text-sm leading-relaxed ${visual.subtextClass}`}>
            {category.subtitle}
          </p>
        </div>

        <div className={`mt-8 border-t pt-5 ${visual.dividerClass}`}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStartCategory(category.id);
            }}
            className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm transition-all duration-200 whitespace-nowrap ${visual.buttonClass}`}
          >
            <span>Start Quiz</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
