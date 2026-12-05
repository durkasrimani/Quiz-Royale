import { useRef, useState } from "react";
import { ArrowRight, Crown, User } from "lucide-react";
import CategoryCard from "./CategoryCard.jsx";

const HERO_IMAGE_URL = "/src/assets/images/hero_quiz_royale_1796464280210.jpg";

export default function Home({
  studentName,
  setStudentName,
  selectedCategoryId,
  setSelectedCategoryId,
  categories,
  onStartQuiz,
  nameInputExternalRef,
}) {
  const [nameError, setNameError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const localInputRef = useRef(null);
  const inputRef = nameInputExternalRef || localInputRef;

  const focusNameInputWithPrompt = (message) => {
    setNameError(message);
    if (inputRef.current) {
      inputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 280);
    }
  };

  const handleStartWithCategory = (categoryId) => {
    const trimmed = studentName.trim();
    const targetCategory =
      categories.find((cat) => cat.id === categoryId) || categories[0];

    if (!trimmed) {
      setSelectedCategoryId(targetCategory.id);
      focusNameInputWithPrompt(
        `Please enter your name first to begin the ${targetCategory.name} quiz.`
      );
      return;
    }
    setNameError("");
    onStartQuiz(trimmed, targetCategory.id);
  };

  const handleHeroStart = () => {
    handleStartWithCategory(selectedCategoryId);
  };

  const handleWelcomeFormSubmit = (event) => {
    event.preventDefault();
    handleStartWithCategory(selectedCategoryId);
  };

  return (
    <div className="royale-fade-in relative overflow-hidden">
      {/* Subtle Decorative Floating Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#F7A8C8]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-48 h-80 w-80 rounded-full bg-[#EC4899]/20 blur-3xl"
      />

      {/* HERO SECTION */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#C02675]">
              <Crown className="h-4 w-4 text-[#C99B42]" aria-hidden="true" />
              <span>Signature Academic Experience</span>
            </p>

            <h1 className="font-editorial text-4xl font-extrabold leading-[1.12] tracking-tight text-[#32152F] sm:text-5xl lg:text-[3.5rem] [text-wrap:balance]">
              Think Pink. Play Smart.{" "}
              <span className="bg-gradient-to-r from-[#EC4899] via-[#C02675] to-[#32152F] bg-clip-text text-transparent">
                Shine Bright.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#32152F]/80">
              Challenge Your Knowledge and Discover Your Potential. Step into a
              refined assessment arena crafted for ambitious learners in Java,
              Python, and General Knowledge.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleHeroStart}
                className="royale-btn-pink inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-base font-bold whitespace-nowrap"
              >
                <span>Start Quiz</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <a
                href="#categories"
                className="royale-btn-soft inline-flex min-h-[54px] items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold whitespace-nowrap"
              >
                Explore Categories
              </a>
            </div>
          </div>

          {/* Right Hero Illustration */}
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="royale-float-slow absolute -right-4 -top-4 h-24 w-24 rounded-full border border-[#E8C47B]/60 bg-gradient-to-br from-[#F7A8C8]/40 to-[#E8C47B]/30 blur-sm"
            />
            <div className="royale-glass-card overflow-hidden p-3 sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#E8C47B]/40 bg-gradient-to-br from-[#32152F] via-[#7A184E] to-[#F7A8C8]">
                {!imageFailed ? (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Luxury pink and plum architectural quiz showcase with golden crown"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
                    <Crown className="mb-4 h-14 w-14 text-[#E8C47B]" aria-hidden="true" />
                    <p className="font-editorial text-2xl font-bold">QUIZ ROYALE</p>
                    <p className="mt-2 text-sm text-pink-100">
                      Curated Java, Python & General Knowledge Challenges
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION (Deep Plum Luxury Contrast Band) */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="royale-plum-panel rounded-3xl px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="pb-6 text-center sm:pb-0 sm:pr-6">
              <p className="font-editorial text-4xl font-extrabold text-[#E8C47B]">
                3
              </p>
              <p className="mt-1.5 text-sm font-semibold tracking-wide text-pink-100">
                Quiz Categories
              </p>
            </div>
            <div className="py-6 text-center sm:px-6 sm:py-0">
              <p className="font-editorial text-4xl font-extrabold text-[#F7A8C8]">
                15
              </p>
              <p className="mt-1.5 text-sm font-semibold tracking-wide text-pink-100">
                Questions
              </p>
            </div>
            <div className="pt-6 text-center sm:pl-6 sm:pt-0">
              <p className="font-editorial text-4xl font-extrabold text-white">
                Unlimited
              </p>
              <p className="mt-1.5 text-sm font-semibold tracking-wide text-pink-100">
                Learning
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WELCOME & STUDENT NAME ENTRY SECTION */}
      <section id="welcome" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="royale-glass-card p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#C02675]">
                Personalize Your Session
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-bold text-[#32152F] sm:text-3xl">
                Welcome, Scholar
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#32152F]/75">
                Enter your name to appear on your live quiz header and final score
                certificate, then choose any subject below.
              </p>
            </div>

            <form
              onSubmit={handleWelcomeFormSubmit}
              noValidate
              className="lg:col-span-7"
            >
              <label
                htmlFor="student-name"
                className="mb-2 block text-sm font-bold text-[#32152F]"
              >
                Student Name
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <User
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C02675]"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    id="student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (nameError && e.target.value.trim()) {
                        setNameError("");
                      }
                    }}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={`w-full rounded-2xl border bg-white py-3.5 pl-11 pr-4 text-base font-medium text-[#32152F] placeholder:text-[#32152F]/40 transition-all ${
                      nameError
                        ? "border-[#C02675] ring-2 ring-[#EC4899]/25"
                        : "border-[#F7A8C8] hover:border-[#EC4899] focus:border-[#C02675]"
                    }`}
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? "student-name-error" : undefined}
                  />
                </div>

                <button
                  type="submit"
                  className="royale-btn-plum inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold whitespace-nowrap shrink-0"
                >
                  <span>Begin Assessment</span>
                  <ArrowRight className="h-4 w-4 text-[#E8C47B]" aria-hidden="true" />
                </button>
              </div>

              {nameError ? (
                <p
                  id="student-name-error"
                  role="alert"
                  className="mt-2.5 text-sm font-semibold text-[#C02675]"
                >
                  {nameError}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      {/* CATEGORY SELECTION SECTION */}
      <section id="categories" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#C02675]">
              Curated Subject Tracks
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-extrabold text-[#32152F] sm:text-4xl">
              Choose Your Quiz Category
            </h2>
          </div>
          <p className="text-sm font-medium text-[#32152F]/75">
            5 targeted questions · 10-minute luxury timed round
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              isSelected={selectedCategoryId === category.id}
              onSelectCategory={setSelectedCategoryId}
              onStartCategory={handleStartWithCategory}
            />
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <div className="royale-plum-panel rounded-3xl p-8 sm:p-10">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold text-[#E8C47B]">About QUIZ ROYALE</p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-white sm:text-3xl">
              Designed for Focused Mastery
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-pink-100/85">
              Every detail of QUIZ ROYALE pairs calm visual elegance with precision
              assessment mechanics so you can think clearly under time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border-t border-white/15 pt-5">
              <p className="font-tabular text-xs font-semibold text-[#E8C47B]">01.</p>
              <h3 className="font-editorial mt-2 text-lg font-bold text-white">
                Seamless Navigation
              </h3>
              <p className="mt-1.5 text-sm text-pink-100/80">
                Move freely between questions with Next and Previous controls while
                every selected answer stays preserved.
              </p>
            </div>

            <div className="border-t border-white/15 pt-5">
              <p className="font-tabular text-xs font-semibold text-[#E8C47B]">02.</p>
              <h3 className="font-editorial mt-2 text-lg font-bold text-white">
                10-Minute Precision Timer
              </h3>
              <p className="mt-1.5 text-sm text-pink-100/80">
                Track remaining time with a live tabular countdown that submits your
                progress automatically at zero.
              </p>
            </div>

            <div className="border-t border-white/15 pt-5">
              <p className="font-tabular text-xs font-semibold text-[#E8C47B]">03.</p>
              <h3 className="font-editorial mt-2 text-lg font-bold text-white">
                Instant Score Insights
              </h3>
              <p className="mt-1.5 text-sm text-pink-100/80">
                Receive your animated percentage ring, correct and wrong counts, and
                full answer review immediately.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
