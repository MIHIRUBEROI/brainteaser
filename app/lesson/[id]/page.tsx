"use client";

import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import StatsHeader from "@/components/StatsHeader";
import LessonNode from "@/components/LessonNode";
import { useState, useEffect } from "react";
import { getXP } from "@/lib/xp";
import { getCompletedLessons } from "@/lib/lessons";

export default function LessonPathPage() {
  const params = useParams();
  const router = useRouter();
  const [xp, setXP] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());

  useEffect(() => {
    setMounted(true);
    setXP(getXP());
    setCompletedLessons(getCompletedLessons());
  }, []);

  if (!mounted) return null;

  const level = Math.floor(xp / 100) + 1;
  const streak = 0;

  // Helper function to determine lesson status
  const getLessonStatus = (checkNumber: number, prevCheckNumber: number | null) => {
    if (completedLessons.has(checkNumber)) {
      return "completed" as const;
    }
    if (prevCheckNumber === null || completedLessons.has(prevCheckNumber)) {
      return "current" as const;
    }
    return "locked" as const;
  };

  // Unit structure with different colors and lessons
  const units = params.id === "1" ? [
    {
      id: 1,
      name: "Basic Probability",
      color: "blue",
      headerColor: "from-blue-400 to-cyan-400",
      lessons: [
        { id: 1, checkNumber: 1, title: "What is Probability?", status: getLessonStatus(1, null) },
        { id: 2, checkNumber: 2, title: "Sample Spaces & Counting", status: getLessonStatus(2, 1) },
        { id: 3, checkNumber: 3, title: "Complement Rule", status: getLessonStatus(3, 2) },
        { id: 4, checkNumber: 4, title: "Common Misconceptions", status: getLessonStatus(4, 3) },
      ]
    },
    {
      id: 2,
      name: "Conditional Probability / Bayes",
      color: "pink",
      headerColor: "from-pink-400 to-pink-500",
      lessons: [
        { id: 5, checkNumber: 5, title: "Conditional Probability", status: getLessonStatus(5, 4) },
        { id: 6, checkNumber: 6, title: "Bayes' Theorem", status: getLessonStatus(6, 5) },
        { id: 7, checkNumber: 7, title: "Base Rates", status: getLessonStatus(7, 6) }
      ]
    },
    {
      id: 3,
      name: "Dependence vs Independence",
      color: "green",
      headerColor: "from-green-400 to-green-500",
      lessons: [
        { id: 9, checkNumber: 9, title: "Independent Events", status: getLessonStatus(9, 7) },
        { id: 10, checkNumber: 10, title: "Dependent Events", status: getLessonStatus(10, 9) },
        { id: 11, checkNumber: 11, title: "Practice", status: getLessonStatus(11, 10) }
      ]
    }
  ] : [
    {
      id: 1,
      name: "Basic Mental Arithmetic",
      color: "purple",
      headerColor: "from-purple-400 to-purple-500",
      lessons: [
        { id: 21, checkNumber: 21, title: "Multiplication Tricks", status: getLessonStatus(21, null) },
        { id: 22, checkNumber: 22, title: "More Multiplication", status: getLessonStatus(22, 21) },
        { id: 23, checkNumber: 23, title: "Addition & Subtraction", status: getLessonStatus(23, 22) },
        { id: 24, checkNumber: 24, title: "Practice Mix", status: getLessonStatus(24, 23) }
      ]
    },
    {
      id: 2,
      name: "Fractions & Percentages",
      color: "orange",
      headerColor: "from-orange-400 to-orange-500",
      lessons: [
        { id: 25, checkNumber: 25, title: "Fraction Conversions", status: getLessonStatus(25, 24) },
        { id: 26, checkNumber: 26, title: "Percentage Calculations", status: getLessonStatus(26, 25) },
        { id: 27, checkNumber: 27, title: "Percent Change", status: getLessonStatus(27, 26) },
        { id: 28, checkNumber: 28, title: "Practice Mix", status: getLessonStatus(28, 27) }
      ]
    },
    {
      id: 3,
      name: "Estimation & Approximation",
      color: "teal",
      headerColor: "from-teal-400 to-teal-500",
      lessons: [
        { id: 29, checkNumber: 29, title: "Strategic Rounding", status: getLessonStatus(29, 28) },
        { id: 30, checkNumber: 30, title: "Order of Magnitude", status: getLessonStatus(30, 29) },
        { id: 31, checkNumber: 31, title: "Fermi Estimation", status: getLessonStatus(31, 30) },
        { id: 32, checkNumber: 32, title: "Sanity Checks", status: getLessonStatus(32, 31) }
      ]
    },
    {
      id: 4,
      name: "Advanced Calculations",
      color: "red",
      headerColor: "from-red-400 to-red-500",
      lessons: [
        { id: 33, checkNumber: 33, title: "Squares & Square Roots", status: getLessonStatus(33, 32) },
        { id: 34, checkNumber: 34, title: "Square Estimation", status: getLessonStatus(34, 33) },
        { id: 35, checkNumber: 35, title: "Exponents", status: getLessonStatus(35, 34) },
        { id: 36, checkNumber: 36, title: "Compound Growth", status: getLessonStatus(36, 35) }
      ]
    }
  ];

  const handleLessonClick = (checkNumber: number) => {
    router.push(`/lesson/${params.id}/practice/${checkNumber}`);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 ml-64">
        <StatsHeader streak={streak} xp={xp} level={level} />

        {/* Lesson Path */}
        <main className="max-w-2xl mx-auto py-12 px-4 min-h-screen">
          <div className="relative pb-20">
            {/* Path line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-300 -translate-x-1/2 z-0" />

            {/* Units and Lessons */}
            <div className="relative z-10 space-y-16">
              {units.map((unit, unitIndex) => (
                <div key={unit.id}>
                  {/* Unit Header */}
                  <div className={`bg-gradient-to-r ${unit.headerColor} px-6 py-4 rounded-xl shadow-md mb-8`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-white mb-1">
                          <span className="text-xs font-bold">SECTION 1, UNIT {unit.id}</span>
                        </div>
                        <h2 className="text-2xl font-bold text-white">{unit.name}</h2>
                      </div>
                      <button
                        onClick={() => router.push(`/lesson/${params.id}/guidebook/${unit.id}`)}
                        className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2 border-2 border-white border-opacity-40"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        <span className="text-sm">GUIDEBOOK</span>
                      </button>
                    </div>
                  </div>

                  {/* Lessons in Unit */}
                  <div className="space-y-12">
                    {unit.lessons.map((lesson, lessonIndex) => (
                      <div key={lesson.id}>
                        <div
                          className={`flex justify-center ${
                            lessonIndex % 2 === 0
                              ? "-translate-x-16"
                              : "translate-x-16"
                          }`}
                        >
                          <LessonNode
                            title={lesson.title}
                            lessonNumber={lesson.checkNumber}
                            status={lesson.status}
                            color={unit.color}
                            onClick={() => handleLessonClick(lesson.checkNumber)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
