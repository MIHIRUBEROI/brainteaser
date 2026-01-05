const XP_KEY = "brainteaser_xp";

export function getXP(): number {
  if (typeof window === "undefined") return 0;
  const stored = localStorage.getItem(XP_KEY);
  return stored ? parseInt(stored, 10) : 0;
}

export function addXP(amount: number): number {
  if (typeof window === "undefined") return 0;
  const current = getXP();
  const newXP = current + amount;
  localStorage.setItem(XP_KEY, newXP.toString());
  return newXP;
}

export function resetXP(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(XP_KEY, "0");
}
