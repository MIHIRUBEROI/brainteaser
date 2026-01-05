"use client";

import { useState, useEffect } from "react";

export type Puzzle = {
  id: number;
  type: "mcq";
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: number;
  xp: number;
};

type PuzzlePlayerProps = {
  puzzle: Puzzle;
  onAnswer: (isCorrect: boolean, xp: number) => void;
  onContinue: () => void;
};

export default function PuzzlePlayer({ puzzle, onAnswer, onContinue }: PuzzlePlayerProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset state when puzzle changes
  useEffect(() => {
    setSelectedAnswer(null);
    setSubmitted(false);
    setIsCorrect(false);
  }, [puzzle.id]);

  const handleSubmit = () => {
    if (submitted || selectedAnswer === null) return;

    const correct = selectedAnswer === puzzle.answer;
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, correct ? puzzle.xp : 0);
  };

  const handleSkip = () => {
    if (submitted) return;
    setSubmitted(true);
    setIsCorrect(false);
    onAnswer(false, 0);
  };

  return (
    <>
      <div className="w-full max-w-3xl mx-auto pb-32">
        {/* Question */}
        <h2 className="text-3xl font-bold mb-12 text-gray-900 text-center">{puzzle.question}</h2>

        {/* Answer options */}
        <div className="space-y-4 mb-12">
          {puzzle.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !submitted && setSelectedAnswer(index)}
              disabled={submitted}
              className={`w-full p-5 text-left rounded-2xl border-2 transition-all flex items-center gap-4 ${
                submitted
                  ? index === puzzle.answer
                    ? "border-green-500 bg-green-50"
                    : index === selectedAnswer
                    ? "border-red-500 bg-red-50"
                    : "border-gray-200 bg-white"
                  : selectedAnswer === index
                  ? "border-blue-400 bg-blue-50"
                  : "border-gray-200 bg-white hover:bg-gray-50"
              } ${submitted ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-sm font-bold ${
                submitted
                  ? index === puzzle.answer
                    ? "border-green-500 bg-green-100 text-green-700"
                    : index === selectedAnswer
                    ? "border-red-500 bg-red-100 text-red-700"
                    : "border-gray-300 bg-white text-gray-400"
                  : selectedAnswer === index
                  ? "border-blue-400 bg-blue-100 text-blue-700"
                  : "border-gray-300 bg-white text-gray-500"
              }`}>
                {index + 1}
              </div>
              <span className={`text-lg ${
                submitted
                  ? index === puzzle.answer
                    ? "text-green-900 font-medium"
                    : index === selectedAnswer
                    ? "text-red-900"
                    : "text-gray-500"
                  : selectedAnswer === index
                  ? "text-gray-900 font-medium"
                  : "text-gray-700"
              }`}>
                {option}
              </span>
            </button>
          ))}
        </div>

        {/* Buttons (shown before submission) */}
        {!submitted && (
          <div className="flex justify-between items-center">
            <button
              onClick={handleSkip}
              className="px-8 py-3 rounded-xl font-bold text-gray-600 border-2 border-gray-300 hover:bg-gray-50 transition-all uppercase text-sm"
            >
              Skip
            </button>
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className={`px-10 py-3 rounded-xl font-bold transition-all uppercase text-sm ${
                selectedAnswer !== null
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Check
            </button>
          </div>
        )}
      </div>

      {/* Full-width bottom banner for explanation */}
      {submitted && (
        <div className={`fixed bottom-0 left-0 right-0 border-t-2 ${
          isCorrect
            ? "bg-green-50 border-green-200"
            : "bg-red-50 border-red-200"
        }`}>
          <div className="max-w-7xl mx-auto px-8 py-10 min-h-[140px]">
            <div className="flex items-start justify-between gap-8">
              <div className="flex-1">
                <div className={`font-bold text-xl mb-2 ${isCorrect ? "text-green-700" : "text-red-700"}`}>
                  {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
                </div>
                <p className="text-gray-700 text-base">{puzzle.explanation}</p>
              </div>
              <button
                onClick={onContinue}
                className={`px-12 py-3 rounded-xl font-bold text-white transition-all uppercase text-sm flex-shrink-0 ${
                  isCorrect
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
