"use client";

import { useEffect, useState } from "react";
import { deleteExpense, getExpenses } from "@/lib/localExpenses";
import { Expense } from "@/lib/types";

function formatDate(dateValue: string) {
  const date = new Date(`${dateValue}T00:00:00`);

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatMoney(amountValue: string) {
  const amount = Number(amountValue);

  if (Number.isNaN(amount)) {
    return "$0.00";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function ExpenseList() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    setExpenses(getExpenses());
  }, []);

  function handleDeleteExpense(id: string) {
    const confirmed = window.confirm("Delete this expense?");

    if (!confirmed) {
      return;
    }

    deleteExpense(id);
    setExpenses(getExpenses());
  }

  if (expenses.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center">
        <p className="text-lg font-black text-white">No expenses saved yet.</p>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Add expenses as they happen so Chad is not trying to rebuild records
          from memory later.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {expenses.map((expense) => (
        <article
          key={expense.id}
          className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-lg shadow-black/20"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-lime-300">
                {formatDate(expense.date)}
              </p>

              <h2 className="mt-2 text-xl font-black text-white">
                {formatMoney(expense.amount)} · {expense.category}
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {expense.vendor || "Vendor not entered"}{" "}
                {expense.cityState ? `· ${expense.cityState}` : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleDeleteExpense(expense.id)}
              className="rounded-full border border-red-900/70 px-3 py-2 text-xs font-bold text-red-300 transition hover:bg-red-950/50"
            >
              Delete
            </button>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <p>
              <span className="font-bold text-slate-100">Reimbursable:</span>{" "}
              {expense.reimbursable ? "Yes" : "No"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Reimbursed:</span>{" "}
              {expense.reimbursed ? "Yes" : "No"}
            </p>
          </div>

          {expense.notes ? (
            <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-950 p-4">
              <p className="text-sm font-black text-slate-200">Notes</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                {expense.notes}
              </p>
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}