"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import PuzzlePlayer, { Puzzle } from "@/components/PuzzlePlayer";
import SessionSummary from "@/components/SessionSummary";
import { addXP } from "@/lib/xp";
import { markLessonComplete } from "@/lib/lessons";
import probabilityPuzzles from "@/data/probability-puzzles.json";

export default function LessonPracticePage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = parseInt(params.id as string);
  const checkId = parseInt(params.checkId as string);

  const [sessionPuzzles, setSessionPuzzles] = useState<Puzzle[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadLessonPuzzles();
  }, []);

  const loadLessonPuzzles = () => {
    // Filter puzzles by lessonId and checkNumber
    const filtered = probabilityPuzzles.filter(
      (p: any) => p.lessonId === lessonId && p.checkNumber === checkId
    ) as Puzzle[];

    setSessionPuzzles(filtered);
    setCurrentIndex(0);
    setCorrectCount(0);
    setTotalXP(0);
    setShowSummary(false);
  };

  const handleAnswer = (isCorrect: boolean, xp: number) => {
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      setTotalXP((prev) => prev + xp);
    }
  };

  const handleContinue = () => {
    if (currentIndex < sessionPuzzles.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Session complete
      if (totalXP > 0) {
        addXP(totalXP);
      }
      setShowSummary(true);
    }
  };

  const handleSummaryRestart = () => {
    loadLessonPuzzles();
  };

  const handleSummaryContinue = () => {
    const percentage = Math.round((correctCount / sessionPuzzles.length) * 100);
    if (percentage >= 80) {
      markLessonComplete(checkId);
    }
    router.push(`/lesson/${lessonId}`);
  };

  if (!mounted || sessionPuzzles.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Loading check {checkId} questions...</div>
      </div>
    );
  }

  if (showSummary) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <SessionSummary
          correctCount={correctCount}
          totalCount={sessionPuzzles.length}
          xpEarned={totalXP}
          onRestart={handleSummaryRestart}
          isLessonPractice={true}
          onContinue={handleSummaryContinue}
        />
      </div>
    );
  }

  const currentPuzzle = sessionPuzzles[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50 p-4 py-12">
      {/* Progress indicator */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/lesson/${lessonId}`)}
            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
            aria-label="Exit practice"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-green-500 h-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / sessionPuzzles.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <svg className="w-7 h-7 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            <span className="text-lg font-bold text-red-500">4</span>
          </div>
        </div>
      </div>

      {/* Puzzle */}
      <PuzzlePlayer puzzle={currentPuzzle} onAnswer={handleAnswer} onContinue={handleContinue} />
    </div>
  );
}
