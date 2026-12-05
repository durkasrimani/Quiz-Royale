import { useRef, useState } from "react";
import { quizCategories } from "./data/questions.js";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";

export default function App() {
  const [screen, setScreen] = useState("home"); // "home" | "quiz" | "result"
  const [studentName, setStudentName] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState(quizCategories[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeExpired, setTimeExpired] = useState(false);
  const [quizRunKey, setQuizRunKey] = useState(0);

  const nameInputRef = useRef(null);

  const activeCategory =
    quizCategories.find((cat) => cat.id === selectedCategoryId) || quizCategories[0];

  const handleStartQuiz = (validatedName, categoryId) => {
    setStudentName(validatedName);
    setSelectedCategoryId(categoryId);
    setSelectedAnswers({});
    setTimeExpired(false);
    setQuizRunKey((prev) => prev + 1);
    setScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectAnswer = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmitQuiz = (autoSubmitted = false) => {
    setTimeExpired(Boolean(autoSubmitted));
    setScreen("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRestartQuiz = () => {
    setSelectedAnswers({});
    setTimeExpired(false);
    setQuizRunKey((prev) => prev + 1);
    setScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToHome = () => {
    setSelectedAnswers({});
    setTimeExpired(false);
    setScreen("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateSection = (sectionId) => {
    const scrollToTarget = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (screen !== "home") {
      setSelectedAnswers({});
      setTimeExpired(false);
      setScreen("home");
      setTimeout(scrollToTarget, 80);
    } else {
      scrollToTarget();
    }
  };

  const handleGetStarted = () => {
    const focusName = () => {
      if (nameInputRef.current) {
        nameInputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => {
          if (nameInputRef.current) {
            nameInputRef.current.focus();
          }
        }, 280);
      }
    };

    if (screen !== "home") {
      setSelectedAnswers({});
      setTimeExpired(false);
      setScreen("home");
      setTimeout(focusName, 80);
    } else {
      focusName();
    }
  };

  return (
    <div className="royale-canvas flex flex-col">
      <Navbar
        currentScreen={screen}
        onNavigateHome={handleBackToHome}
        onNavigateSection={handleNavigateSection}
        onGetStarted={handleGetStarted}
      />

      <main className="flex-1">
        {screen === "home" ? (
          <Home
            studentName={studentName}
            setStudentName={setStudentName}
            selectedCategoryId={selectedCategoryId}
            setSelectedCategoryId={setSelectedCategoryId}
            categories={quizCategories}
            onStartQuiz={handleStartQuiz}
            nameInputExternalRef={nameInputRef}
          />
        ) : null}

        {screen === "quiz" ? (
          <Quiz
            key={quizRunKey}
            studentName={studentName}
            category={activeCategory}
            questions={activeCategory.questions}
            selectedAnswers={selectedAnswers}
            onSelectAnswer={handleSelectAnswer}
            onSubmitQuiz={handleSubmitQuiz}
            onExitHome={handleBackToHome}
          />
        ) : null}

        {screen === "result" ? (
          <Result
            studentName={studentName}
            categoryName={activeCategory.name}
            questions={activeCategory.questions}
            selectedAnswers={selectedAnswers}
            timeExpired={timeExpired}
            onRestartQuiz={handleRestartQuiz}
            onBackToHome={handleBackToHome}
          />
        ) : null}
      </main>

      <footer className="border-t border-pink-200/70 bg-white/55 py-6 text-center text-xs font-medium text-[#32152F]/70 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          QUIZ ROYALE · Crafted for Smart Learning
        </div>
      </footer>
    </div>
  );
}
