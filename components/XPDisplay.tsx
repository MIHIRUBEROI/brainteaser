"use client";

type XPDisplayProps = {
  xp: number;
};

export default function XPDisplay({ xp }: XPDisplayProps) {
  const level = Math.floor(xp / 100) + 1;
  const xpInCurrentLevel = xp % 100;
  const progressPercentage = xpInCurrentLevel;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 w-full max-w-xs">
      {/* Level and XP */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <span className="text-sm text-gray-600">Level</span>
          <div className="text-2xl font-bold text-blue-600">{level}</div>
        </div>
        <div className="text-right">
          <span className="text-sm text-gray-600">Total XP</span>
          <div className="text-2xl font-bold text-gray-800">{xp}</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* XP to next level */}
      <div className="text-xs text-gray-500 text-center mt-1">
        {xpInCurrentLevel}/100 XP to Level {level + 1}
      </div>
    </div>
  );
}
