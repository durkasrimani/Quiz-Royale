import { useEffect, useState } from "react";
import { CheckCircle2, Crown, Home as HomeIcon, RotateCcw, XCircle } from "lucide-react";

function getMotivationalFeedback(percentage, studentName) {
  if (percentage >= 80) {
    return {
      headline: `Royal Mastery, ${studentName}!`,
      message:
        "Exceptional command of the material. Your precision and focus earned top honours.",
    };
  }
  if (percentage >= 60) {
    return {
      headline: `Brilliant Effort, ${studentName}!`,
      message:
        "You built a strong score across the board. Review the missed items below to claim 100%.",
    };
  }
  if (percentage >= 40) {
    return {
      headline: `Well Played, ${studentName}!`,
      message:
        "You are building momentum. A quick review of the answer key will sharpen your next run.",
    };
  }
  return {
    headline: `Keep Shining, ${studentName}!`,
    message:
      "Every great scholar starts with practice. Review the correct answers below and play again!",
  };
}

export default function Result({
  studentName,
  categoryName,
  questions,
  selectedAnswers,
  timeExpired,
  onRestartQuiz,
  onBackToHome,
}) {
  const totalQuestions = questions.length;
  const correctAnswers = questions.reduce((count, question) => {
    return selectedAnswers[question.id] === question.correctAnswer ? count + 1 : count;
  }, 0);
  const wrongAnswers = totalQuestions - correctAnswers;
  const percentage =
    totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

  // Animate circular score ring from 0 to final percentage on mount
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  useEffect(() => {
    const timerId = setTimeout(() => {
      setAnimatedPercentage(percentage);
    }, 80);
    return () => clearTimeout(timerId);
  }, [percentage]);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedPercentage / 100) * circumference;

  const feedback = getMotivationalFeedback(percentage, studentName);

  return (
    <div className="royale-fade-in mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Luxury Plum + Pink + Gold Hero Result Card */}
      <section className="royale-plum-panel rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col items-center gap-8 border-b border-white/15 pb-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8C47B]">
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>{categoryName} Assessment Complete</span>
              {timeExpired ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F7A8C8]">Auto-submitted at 00:00</span>
                </>
              ) : null}
            </div>

            <h1 className="font-editorial mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {feedback.headline}
            </h1>
            <p className="mt-2.5 max-w-xl text-base leading-relaxed text-pink-100/85">
              {feedback.message}
            </p>
            <p className="mt-3 text-sm font-medium text-[#F7A8C8]">
              Student: <span className="font-bold text-white">{studentName}</span>
            </p>
          </div>

          {/* Animated Circular Score Indicator */}
          <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
            <svg
              className="h-full w-full -rotate-90"
              viewBox="0 0 140 140"
              role="img"
              aria-label={`Score percentage ${percentage} percent`}
            >
              <defs>
                <linearGradient id="royaleScoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F7A8C8" />
                  <stop offset="55%" stopColor="#EC4899" />
                  <stop offset="100%" stopColor="#E8C47B" />
                </linearGradient>
              </defs>
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="12"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="url(#royaleScoreGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="royale-score-ring"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-tabular text-3xl font-extrabold text-white">
                {percentage}%
              </span>
              <span className="text-xs font-semibold text-[#E8C47B]">Score</span>
            </div>
          </div>
        </div>

        {/* 4 Key Result Stats */}
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
            <dt className="text-xs font-medium text-pink-100">Total Questions</dt>
            <dd className="font-tabular mt-1 text-2xl font-bold text-white">
              {totalQuestions}
            </dd>
          </div>

          <div className="rounded-2xl border border-[#E8C47B]/35 bg-[#E8C47B]/15 p-4">
            <dt className="text-xs font-medium text-[#E8C47B]">Correct Answers</dt>
            <dd className="font-tabular mt-1 text-2xl font-bold text-white">
              {correctAnswers}
            </dd>
          </div>

          <div className="rounded-2xl border border-[#EC4899]/40 bg-[#EC4899]/20 p-4">
            <dt className="text-xs font-medium text-[#F7A8C8]">Wrong Answers</dt>
            <dd className="font-tabular mt-1 text-2xl font-bold text-white">
              {wrongAnswers}
            </dd>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
            <dt className="text-xs font-medium text-pink-100">Percentage</dt>
            <dd className="font-tabular mt-1 text-2xl font-bold text-[#E8C47B]">
              {percentage}%
            </dd>
          </div>
        </dl>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onRestartQuiz}
            className="royale-btn-pink inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-bold whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Play Again</span>
          </button>

          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E8C47B]/50 bg-white px-7 py-3 text-sm font-bold text-[#32152F] transition-colors hover:bg-[#FFF0F5] whitespace-nowrap shrink-0"
          >
            <HomeIcon className="h-4 w-4 text-[#C02675]" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>
      </section>

      {/* Answer Key Review Card */}
      <section className="royale-glass-card mt-7 p-6 sm:p-9">
        <div className="mb-6 flex items-center justify-between border-b border-pink-200/70 pb-4">
          <h2 className="font-editorial text-xl font-bold text-[#32152F]">
            Question-by-Question Review
          </h2>
          <span className="font-tabular text-xs font-semibold text-[#C02675]">
            {correctAnswers} of {totalQuestions} Correct
          </span>
        </div>

        <div className="divide-y divide-pink-200/60">
          {questions.map((question, index) => {
            const userAnswer = selectedAnswers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <div key={question.id} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <p className="text-base font-semibold text-[#32152F]">
                    <span className="font-tabular mr-2 text-[#C02675]">
                      0{index + 1}.
                    </span>
                    {question.question}
                  </p>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-bold ${
                      isCorrect ? "text-emerald-700" : "text-[#C02675]"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Incorrect</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#32152F]/80">
                  <p>
                    Your answer:{" "}
                    <span
                      className={`font-semibold ${
                        isCorrect ? "text-emerald-700" : "text-[#C02675]"
                      }`}
                    >
                      {userAnswer || "Not answered"}
                    </span>
                  </p>
                  {!isCorrect ? (
                    <p>
                      Correct answer:{" "}
                      <span className="font-bold text-[#32152F]">
                        {question.correctAnswer}
                      </span>
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
