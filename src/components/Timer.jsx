import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Clock } from "lucide-react";

export default function Timer({ initialSeconds = 600, onTimeUp, isRunning = true }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const onTimeUpRef = useRef(onTimeUp);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    hasTriggeredRef.current = false;
  }, [initialSeconds]);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  useEffect(() => {
    if (secondsLeft === 0 && isRunning && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      if (onTimeUpRef.current) {
        onTimeUpRef.current();
      }
    }
  }, [secondsLeft, isRunning]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const isLowTime = secondsLeft <= 60;

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border px-4 py-2.5 transition-colors ${
        isLowTime
          ? "border-[#E8C47B] bg-[#C02675] text-white shadow-md shadow-pink-900/30"
          : "border-[#E8C47B]/40 bg-white/10 text-white"
      }`}
      aria-live="polite"
      aria-label={`Time remaining ${minutes} minutes and ${seconds} seconds`}
    >
      {isLowTime ? (
        <AlertTriangle className="h-4 w-4 shrink-0 text-[#E8C47B]" aria-hidden="true" />
      ) : (
        <Clock className="h-4 w-4 shrink-0 text-[#E8C47B]" aria-hidden="true" />
      )}
      <div className="flex items-baseline gap-2">
        <span className="text-xs font-medium text-pink-100 whitespace-nowrap">
          {isLowTime ? "Low Time" : "Time Left"}
        </span>
        <span className="font-tabular text-base font-bold tracking-tight text-[#E8C47B]">
          {formattedTime}
        </span>
      </div>
    </div>
  );
}
