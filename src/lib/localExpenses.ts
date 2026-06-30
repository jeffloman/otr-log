import { Expense } from "@/lib/types";

const STORAGE_KEY = "chad-otr-expenses";

export function getExpenses(): Expense[] {
  if (typeof window === "undefined") {
    return [];
  }

  const storedExpenses = window.localStorage.getItem(STORAGE_KEY);

  if (!storedExpenses) {
    return [];
  }

  try {
    const parsedExpenses = JSON.parse(storedExpenses) as Expense[];

    if (!Array.isArray(parsedExpenses)) {
      return [];
    }

    return parsedExpenses;
  } catch {
    return [];
  }
}

export function saveExpense(expense: Expense): void {
  if (typeof window === "undefined") {
    return;
  }

  const currentExpenses = getExpenses();
  const updatedExpenses = [expense, ...currentExpenses];

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedExpenses));
}

export function deleteExpense(id: string): void {
  if (typeof window === "undefined") {
    return;
  }

  const currentExpenses = getExpenses();
  const updatedExpenses = currentExpenses.filter((expense) => expense.id !== id);

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedExpenses));
}

export function getExpensesForCurrentMonth(): Expense[] {
  const expenses = getExpenses();
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return expenses.filter((expense) => {
    const expenseDate = new Date(`${expense.date}T00:00:00`);

    return (
      expenseDate.getMonth() === currentMonth &&
      expenseDate.getFullYear() === currentYear
    );
  });
}

export function getCurrentMonthExpenseTotal(): number {
  const currentMonthExpenses = getExpensesForCurrentMonth();

  return currentMonthExpenses.reduce((total, expense) => {
    const amount = Number(expense.amount);

    if (Number.isNaN(amount)) {
      return total;
    }

    return total + amount;
  }, 0);
}

export function getUnreimbursedExpenseTotal(): number {
  const expenses = getExpenses();

  return expenses.reduce((total, expense) => {
    const amount = Number(expense.amount);

    if (Number.isNaN(amount)) {
      return total;
    }

    if (expense.reimbursable && !expense.reimbursed) {
      return total + amount;
    }

    return total;
  }, 0);
}