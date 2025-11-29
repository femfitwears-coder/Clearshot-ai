const CREDITS_KEY = "clearshot-credits";
const VISITOR_KEY = "clearshot-visitor";

function getVisitorId(): string {
  let visitorId = localStorage.getItem(VISITOR_KEY);
  if (!visitorId) {
    visitorId = `visitor_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    localStorage.setItem(VISITOR_KEY, visitorId);
  }
  return visitorId;
}

export function getCredits(): number {
  const credits = localStorage.getItem(CREDITS_KEY);
  return credits ? parseInt(credits, 10) : 0;
}

export function setCredits(credits: number): void {
  localStorage.setItem(CREDITS_KEY, credits.toString());
}

export function useCredit(): boolean {
  const current = getCredits();
  if (current <= 0) return false;
  setCredits(current - 1);
  return true;
}

export function addCredits(amount: number): void {
  const current = getCredits();
  setCredits(current + amount);
}

export { getVisitorId };
