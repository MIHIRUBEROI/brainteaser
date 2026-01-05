const LESSONS_KEY = "brainteaser_completed_lessons";

export function getCompletedLessons(): Set<number> {
  if (typeof window === "undefined") return new Set();
  const stored = localStorage.getItem(LESSONS_KEY);
  return stored ? new Set(JSON.parse(stored)) : new Set();
}

export function markLessonComplete(checkId: number): void {
  if (typeof window === "undefined") return;
  const completed = getCompletedLessons();
  completed.add(checkId);
  localStorage.setItem(LESSONS_KEY, JSON.stringify(Array.from(completed)));
}

export function isLessonComplete(checkId: number): boolean {
  return getCompletedLessons().has(checkId);
}
