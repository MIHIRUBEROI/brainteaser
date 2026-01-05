"use client";

type LessonNodeProps = {
  title: string;
  lessonNumber: number;
  status: "locked" | "unlocked" | "current" | "completed";
  color?: string;
  onClick?: () => void;
};

export default function LessonNode({ title, lessonNumber, status, color = "blue", onClick }: LessonNodeProps) {
  const getStyles = () => {
    const colorMap: Record<string, { bg: string; border: string; ring: string }> = {
      blue: { bg: "bg-blue-500", border: "border-blue-600", ring: "ring-blue-300" },
      pink: { bg: "bg-pink-500", border: "border-pink-600", ring: "ring-pink-300" },
      green: { bg: "bg-green-500", border: "border-green-600", ring: "ring-green-300" },
      purple: { bg: "bg-purple-500", border: "border-purple-600", ring: "ring-purple-300" },
      orange: { bg: "bg-orange-500", border: "border-orange-600", ring: "ring-orange-300" },
      teal: { bg: "bg-teal-500", border: "border-teal-600", ring: "ring-teal-300" },
      red: { bg: "bg-red-500", border: "border-red-600", ring: "ring-red-300" },
    };

    const colors = colorMap[color] || colorMap.blue;

    switch (status) {
      case "completed":
        return `${colors.bg} ${colors.border} cursor-pointer hover:scale-110`;
      case "current":
        return `${colors.bg} ${colors.border} cursor-pointer hover:scale-110 ring-4 ${colors.ring}`;
      case "unlocked":
        return `${colors.bg} ${colors.border} cursor-pointer hover:scale-110`;
      case "locked":
        return "bg-gray-300 border-gray-400 cursor-not-allowed opacity-50";
      default:
        return "bg-gray-300 border-gray-400";
    }
  };

  const showContent = () => {
    if (status === "completed") {
      return (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      );
    }
    return null;
  };

  return (
    <button
      onClick={status !== "locked" ? onClick : undefined}
      disabled={status === "locked"}
      className={`w-20 h-20 rounded-full border-4 flex items-center justify-center text-white shadow-lg transition-all ${getStyles()}`}
    >
      {showContent()}
    </button>
  );
}
