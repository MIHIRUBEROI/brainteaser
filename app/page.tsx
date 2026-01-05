"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import StatsHeader from "@/components/StatsHeader";
import { getXP } from "@/lib/xp";

const firmData: { [key: string]: { name: string; color: string; bg: string } } = {
  JS: { name: "Jane Street", color: "#0c2196", bg: "#eff6ff" },
  C: { name: "Citadel", color: "#000000", bg: "#f9fafb" },
  TS: { name: "Two Sigma", color: "#0EA5E9", bg: "#f0f9ff" },
  SIG: { name: "SIG", color: "#1e3a8a", bg: "#eff6ff" },
  JT: { name: "Jump Trading", color: "#DC2626", bg: "#fef2f2" },
  HRT: { name: "HRT", color: "#059669", bg: "#f0fdf4" },
  OP: { name: "Optiver", color: "#FF3300", bg: "#fff7ed" },
  IMC: { name: "IMC", color: "#0891B2", bg: "#f0fdfa" },
  DRW: { name: "DRW", color: "#4338CA", bg: "#eef2ff" },
};

export default function Home() {
  const [xp, setXP] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setXP(getXP());
  }, []);

  if (!mounted) {
    return null;
  }

  const level = Math.floor(xp / 100) + 1;
  const streak = 0; // TODO: implement streak tracking

  const lessons = [
    {
      id: 1,
      title: "Probability and Randomness Intuition",
      level: "A1",
      completed: false,
      progress: 0,
      firms: ["JS", "C", "TS", "SIG"]
    },
    {
      id: 2,
      title: "Mental Math and Numerical Intuition",
      level: "A1",
      completed: false,
      progress: 0,
      firms: ["JS", "JT", "HRT", "OP"]
    },
    {
      id: 3,
      title: "Expected Value, Risk, and Payoff Reasoning",
      level: "A1",
      completed: false,
      progress: 0,
      firms: ["C", "TS", "SIG", "JT"]
    },
    {
      id: 4,
      title: "Market-Making, Betting & Adversarial Puzzles",
      level: "A1",
      completed: false,
      progress: 0,
      firms: ["JS", "OP", "IMC", "HRT"]
    },
    {
      id: 5,
      title: "Logic & Invariant-Style Puzzles",
      level: "A1",
      completed: false,
      progress: 0,
      firms: ["JS", "C", "TS", "DRW"]
    },
  ];

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />

      <div className="flex-1 ml-64">
        <StatsHeader streak={streak} xp={xp} level={level} />

        <main className="max-w-4xl mx-auto p-8">
          {/* Header */}
          <div className="mb-8">
            <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4">
              <span>←</span>
              <span className="text-sm font-bold">Back</span>
            </button>
          </div>

          {/* Lessons */}
          <div className="space-y-4">
            {lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-gray-300 transition-all shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-gray-400 text-xs uppercase tracking-wider font-medium">Important for</span>
                      <div className="flex items-center gap-2 flex-wrap">
                        {lesson.firms.map((firm) => {
                          const firmInfo = firmData[firm];
                          return (
                            <span
                              key={firm}
                              className="px-3 py-1 rounded-md text-xs font-semibold transition-opacity hover:opacity-80"
                              style={{
                                color: firmInfo.color,
                                backgroundColor: firmInfo.bg
                              }}
                              title={firmInfo.name}
                            >
                              {firmInfo.name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{lesson.title}</h3>

                    {lesson.completed ? (
                      <div className="flex items-center gap-2">
                        <span className="text-green-500">✓ COMPLETED!</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden max-w-xs">
                          <div
                            className="bg-green-500 h-full"
                            style={{ width: `${lesson.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-500">{lesson.progress}%</span>
                      </div>
                    )}
                  </div>

                  <Link
                    href={`/lesson/${lesson.id}`}
                    className="bg-transparent border-2 border-blue-400 text-blue-500 hover:bg-blue-50 px-6 py-2 rounded-xl font-bold transition-all"
                  >
                    {lesson.completed ? "REVIEW" : "START"}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Daily Challenge */}
          <div className="mt-12 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Daily Challenge</h3>
                <p className="text-blue-50">Complete 10 puzzles to earn bonus XP!</p>
              </div>
              <Link
                href="/practice"
                className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-3 rounded-xl font-bold transition-all shadow-lg"
              >
                START NOW
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
