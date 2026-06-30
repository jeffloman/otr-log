"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { saveExpense } from "@/lib/localExpenses";
import { Expense, ExpenseCategory } from "@/lib/types";

const expenseCategories: ExpenseCategory[] = [
  "Meals",
  "Parking",
  "Showers",
  "Laundry",
  "Tools",
  "Truck Supplies",
  "Phone/GPS",
  "Lodging",
  "Other",
];

function getTodayDateValue() {
  return new Date().toISOString().slice(0, 10);
}

export function ExpenseForm() {
  const router = useRouter();

  const [date, setDate] = useState(getTodayDateValue());
  const [category, setCategory] = useState<ExpenseCategory>("Meals");
  const [amount, setAmount] = useState("");
  const [vendor, setVendor] = useState("");
  const [cityState, setCityState] = useState("");
  const [reimbursable, setReimbursable] = useState(false);
  const [reimbursed, setReimbursed] = useState(false);
  const [notes, setNotes] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      date,
      category,
      amount: amount.trim(),
      vendor: vendor.trim(),
      cityState: cityState.trim(),
      reimbursable,
      reimbursed,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    saveExpense(newExpense);
    router.push("/expenses");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <label className="block text-sm font-bold text-slate-200">Date</label>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none focus:border-lime-400"
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Category
          </label>
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as ExpenseCategory)
            }
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none focus:border-lime-400"
          >
            {expenseCategories.map((expenseCategory) => (
              <option key={expenseCategory} value={expenseCategory}>
                {expenseCategory}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Amount
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="18.42"
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
            required
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Vendor / place
          </label>
          <input
            type="text"
            value={vendor}
            onChange={(event) => setVendor(event.target.value)}
            placeholder="Pilot, Love's, Walmart..."
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            City / State
          </label>
          <input
            type="text"
            value={cityState}
            onChange={(event) => setCityState(event.target.value)}
            placeholder="Nashville, TN"
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
          />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <p className="text-sm font-bold text-slate-200">Reimbursement</p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setReimbursable(!reimbursable)}
            className={`rounded-2xl px-4 py-3 text-base font-black transition ${
              reimbursable
                ? "bg-lime-400 text-slate-950"
                : "border border-slate-700 bg-slate-950 text-slate-300"
            }`}
          >
            Reimbursable: {reimbursable ? "Yes" : "No"}
          </button>

          <button
            type="button"
            onClick={() => setReimbursed(!reimbursed)}
            className={`rounded-2xl px-4 py-3 text-base font-black transition ${
              reimbursed
                ? "bg-lime-400 text-slate-950"
                : "border border-slate-700 bg-slate-950 text-slate-300"
            }`}
          >
            Reimbursed: {reimbursed ? "Yes" : "No"}
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <label className="block text-sm font-bold text-slate-200">
          Notes
        </label>
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          rows={4}
          placeholder="Receipt details, reason for expense, payroll note..."
          className="mt-2 w-full resize-none rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-3xl bg-lime-400 px-5 py-4 text-lg font-black text-slate-950 shadow-lg shadow-lime-400/10 transition hover:bg-lime-300"
      >
        Save Expense
      </button>
    </form>
  );
}