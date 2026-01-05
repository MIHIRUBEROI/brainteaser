"use client";

import { useState, useEffect } from "react";
import PuzzlePlayer, { Puzzle } from "@/components/PuzzlePlayer";
import SessionSummary from "@/components/SessionSummary";
import { addXP } from "@/lib/xp";
import puzzlesData from "@/data/puzzles.json";

const PUZZLES_PER_SESSION = 10;

function getRandomPuzzles(count: number): Puzzle[] {
  const shuffled = [...puzzlesData].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count) as Puzzle[];
}

export default function PracticePage() {
  const [sessionPuzzles, setSessionPuzzles] = useState<Puzzle[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    startNewSession();
  }, []);

  const startNewSession = () => {
    setSessionPuzzles(getRandomPuzzles(PUZZLES_PER_SESSION));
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

  if (!mounted || sessionPuzzles.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Loading puzzles...</div>
      </div>
    );
  }

  if (showSummary) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <SessionSummary
          correctCount={correctCount}
          totalCount={PUZZLES_PER_SESSION}
          xpEarned={totalXP}
          onRestart={startNewSession}
        />
      </div>
    );
  }

  const currentPuzzle = sessionPuzzles[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50 p-4 py-12">
      {/* Progress indicator */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-bold text-gray-700">
            Question {currentIndex + 1} of {PUZZLES_PER_SESSION}
          </span>
          <span className="text-sm font-bold text-gray-700">
            {correctCount} correct • {totalXP} XP
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-green-500 h-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / PUZZLES_PER_SESSION) * 100}%` }}
          />
        </div>
      </div>

      {/* Puzzle */}
      <PuzzlePlayer puzzle={currentPuzzle} onAnswer={handleAnswer} onContinue={handleContinue} />
    </div>
  );
}
