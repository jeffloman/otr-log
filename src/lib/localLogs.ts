import { DailyLog } from "@/lib/types";

const STORAGE_KEY = "chad-otr-daily-logs";

export function getDailyLogs(): DailyLog[] {
  if (typeof window === "undefined") {
    return [];
  }

  const storedLogs = window.localStorage.getItem(STORAGE_KEY);

  if (!storedLogs) {
    return [];
  }

  try {
    const parsedLogs = JSON.parse(storedLogs) as DailyLog[];

    if (!Array.isArray(parsedLogs)) {
      return [];
    }

    return parsedLogs;
  } catch {
    return [];
  }
}

export function saveDailyLog(log: DailyLog): void {
  if (typeof window === "undefined") {
    return;
  }

  const currentLogs = getDailyLogs();
  const updatedLogs = [log, ...currentLogs];

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogs));
}

export function deleteDailyLog(id: string): void {
  if (typeof window === "undefined") {
    return;
  }

  const currentLogs = getDailyLogs();
  const updatedLogs = currentLogs.filter((log) => log.id !== id);

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogs));
}

export function getLogsForCurrentMonth(): DailyLog[] {
  const logs = getDailyLogs();
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return logs.filter((log) => {
    const logDate = new Date(`${log.date}T00:00:00`);

    return (
      logDate.getMonth() === currentMonth &&
      logDate.getFullYear() === currentYear
    );
  });
}

export function getNightsAwayForCurrentMonth(): number {
  const currentMonthLogs = getLogsForCurrentMonth();

  return currentMonthLogs.filter((log) => log.sleptAwayFromHome).length;
}