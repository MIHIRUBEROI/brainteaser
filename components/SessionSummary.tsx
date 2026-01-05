"use client";

import Link from "next/link";

type SessionSummaryProps = {
  correctCount: number;
  totalCount: number;
  xpEarned: number;
  onRestart: () => void;
  isLessonPractice?: boolean;
  onContinue?: () => void;
};

export default function SessionSummary({
  correctCount,
  totalCount,
  xpEarned,
  onRestart,
  isLessonPractice = false,
  onContinue,
}: SessionSummaryProps) {
  const percentage = Math.round((correctCount / totalCount) * 100);
  const passed = percentage >= 80;

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-2xl border-2 border-gray-200 shadow-2xl text-center">
      {/* Performance Icon */}
      <div className="mb-6">
        {percentage >= 90 ? (
          <div className="w-20 h-20 mx-auto bg-yellow-400 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
        ) : percentage >= 70 ? (
          <div className="w-20 h-20 mx-auto bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        ) : (
          <div className="w-20 h-20 mx-auto bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold text-white">{percentage}%</span>
          </div>
        )}
      </div>

      {/* Title */}
      <h2 className="text-3xl font-bold mb-2 text-gray-900">Session Complete!</h2>

      {/* Score */}
      <div className="text-5xl font-bold text-green-500 mb-6">
        {correctCount}/{totalCount}
      </div>

      {/* Percentage */}
      <div className="text-xl text-gray-600 mb-8">{percentage}% Correct</div>

      {/* XP Earned */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white py-4 px-6 rounded-xl mb-8 inline-block shadow-lg">
        <span className="text-2xl font-bold">+{xpEarned} XP</span>
      </div>

      {/* Performance message */}
      <p className="text-gray-600 mb-8">
        {percentage >= 90
          ? "Outstanding! You're crushing these puzzles!"
          : percentage >= 70
          ? "Great job! Keep up the momentum!"
          : percentage >= 50
          ? "Good effort! Practice makes perfect."
          : "Don't give up! Review and try again."}
      </p>

      {/* Action buttons */}
      <div className="flex gap-4 justify-center">
        {isLessonPractice ? (
          passed ? (
            <button
              onClick={onContinue}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl transition-all shadow"
            >
              Continue
            </button>
          ) : (
            <>
              <button
                onClick={onRestart}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl transition-all shadow"
              >
                Practice Again
              </button>
              <button
                onClick={onContinue}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-8 rounded-xl transition-all"
              >
                Home
              </button>
            </>
          )
        ) : (
          <>
            <button
              onClick={onRestart}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl transition-all shadow"
            >
              Practice Again
            </button>
            <Link
              href="/"
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-8 rounded-xl transition-all"
            >
              Home
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
