import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Crown, Send } from "lucide-react";
import Question from "./Question.jsx";
import Timer from "./Timer.jsx";

export default function Quiz({
  studentName,
  category,
  questions,
  selectedAnswers,
  onSelectAnswer,
  onSubmitQuiz,
  onExitHome,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const answeredCount = questions.reduce(
    (count, q) => (selectedAnswers[q.id] ? count + 1 : count),
    0
  );
  const progressPercentage = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handleSelectOption = (option) => {
    onSelectAnswer(currentQuestion.id, option);
  };

  const handlePrevious = () => {
    if (!isFirstQuestion) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="royale-fade-in mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Contrasting Midnight Plum Quiz Header */}
      <div className="royale-plum-panel mb-7 flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-pink-100">
            <Crown className="h-4 w-4 text-[#E8C47B]" aria-hidden="true" />
            <span className="font-bold text-white">{studentName}</span>
            <span aria-hidden="true" className="text-[#E8C47B]">
              ·
            </span>
            <span className="font-semibold text-[#F7A8C8]">{category.name}</span>
            <span aria-hidden="true" className="text-[#E8C47B]">
              ·
            </span>
            <span className="font-tabular text-pink-100">
              {answeredCount}/{totalQuestions} Answered
            </span>
          </div>
          <h1 className="font-editorial mt-1.5 text-2xl font-bold text-white sm:text-3xl">
            {category.name} Royale Challenge
          </h1>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <Timer initialSeconds={600} onTimeUp={() => onSubmitQuiz(true)} isRunning />
          <button
            type="button"
            onClick={onExitHome}
            className="rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            Exit
          </button>
        </div>
      </div>

      {/* Main Question Workspace + Question Navigator */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        <main className="royale-glass-card p-6 sm:p-9 lg:col-span-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-[#32152F]/75">
              <span className="font-tabular">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span className="font-tabular text-[#C02675]">
                {progressPercentage}% Complete
              </span>
            </div>
            <div
              className="royale-progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercentage}
              aria-label="Quiz progress"
            >
              <div
                className="royale-progress-fill"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <Question
            key={currentQuestion.id}
            questionData={currentQuestion}
            questionNumber={currentIndex + 1}
            totalQuestions={totalQuestions}
            selectedAnswer={selectedAnswers[currentQuestion.id] || ""}
            onSelectOption={handleSelectOption}
          />

          {/* Navigation Controls */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-pink-200/70 pt-6">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={isFirstQuestion}
              className="royale-btn-soft inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {isLastQuestion ? (
              <button
                type="button"
                onClick={() => onSubmitQuiz(false)}
                className="royale-btn-pink inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold whitespace-nowrap shrink-0"
              >
                <span>Submit Quiz</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="royale-btn-pink inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-2.5 text-sm font-bold whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </main>

        {/* Question Step Navigator */}
        <aside className="royale-glass-card flex flex-col justify-between p-6 lg:col-span-4">
          <div>
            <h2 className="font-editorial text-lg font-bold text-[#32152F]">
              Question Map
            </h2>
            <p className="mt-1 text-xs text-[#32152F]/70">
              Select any number to jump ahead or revisit previous answers.
            </p>

            <div className="mt-5 grid grid-cols-5 gap-2.5 lg:grid-cols-3">
              {questions.map((question, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(selectedAnswers[question.id]);

                return (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to question ${idx + 1}${
                      isAnswered ? ", answered" : ", unanswered"
                    }`}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`font-tabular flex h-12 items-center justify-center gap-1 rounded-2xl border text-sm font-bold transition-all ${
                      isCurrent
                        ? "border-[#E8C47B] bg-gradient-to-br from-[#EC4899] to-[#C02675] text-white shadow-md shadow-pink-500/30"
                        : isAnswered
                        ? "border-[#EC4899]/40 bg-[#FFF0F5] text-[#C02675] hover:border-[#EC4899]"
                        : "border-pink-200/70 bg-white/80 text-[#32152F]/75 hover:border-[#F7A8C8]"
                    }`}
                  >
                    <span>{idx + 1}</span>
                    {isAnswered && !isCurrent ? (
                      <Check className="h-3.5 w-3.5 text-[#EC4899]" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-pink-200/70 pt-5">
            <div className="space-y-2.5 text-xs font-medium text-[#32152F]/75">
              <div className="flex items-center justify-between">
                <span>Answered Questions</span>
                <span className="font-tabular font-bold text-[#C02675]">
                  {answeredCount} of {totalQuestions}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Remaining</span>
                <span className="font-tabular font-bold text-[#32152F]">
                  {totalQuestions - answeredCount}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
