import { CheckCircle2 } from "lucide-react";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export default function Question({
  questionData,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectOption,
}) {
  return (
    <div className="royale-fade-in">
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold text-[#C02675]">
          Question {questionNumber} of {totalQuestions}
        </p>
        <h2 className="font-editorial text-2xl font-bold leading-snug text-[#32152F] sm:text-3xl">
          {questionData.question}
        </h2>
      </div>

      <div
        className="grid grid-cols-1 gap-4"
        role="radiogroup"
        aria-label={`Options for question ${questionNumber}`}
      >
        {questionData.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const letter = OPTION_LETTERS[index] || String(index + 1);

          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectOption(option)}
              className={`royale-option flex min-h-[60px] w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left ${
                isSelected ? "royale-option-selected" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`font-tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                    isSelected
                      ? "bg-[#32152F] text-[#E8C47B]"
                      : "bg-white text-[#C02675] border border-pink-200"
                  }`}
                >
                  {letter}
                </span>
                <span
                  className={`text-base font-semibold leading-snug ${
                    isSelected ? "text-white" : "text-[#32152F]"
                  }`}
                >
                  {option}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {isSelected ? (
                  <>
                    <span className="hidden text-xs font-semibold text-[#FFF0F5] sm:inline">
                      Selected
                    </span>
                    <CheckCircle2 className="h-5 w-5 text-[#E8C47B]" aria-hidden="true" />
                  </>
                ) : (
                  <span
                    className="h-5 w-5 rounded-full border-2 border-[#EC4899]/35 bg-white"
                    aria-hidden="true"
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
