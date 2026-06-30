import Link from "next/link";
import { ExpenseList } from "@/components/ExpenseList";

export default function ExpensesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className="text-sm font-bold text-lime-300 hover:text-lime-200"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Saved Expenses
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-400">
            These expenses are currently saved in this browser on this device.
            Receipt photo uploads will come later.
          </p>
        </div>

        <Link
          href="/expenses/new"
          className="rounded-2xl bg-lime-400 px-5 py-4 text-center text-base font-black text-slate-950 transition hover:bg-lime-300"
        >
          Add Expense
        </Link>
      </div>

      <ExpenseList />
    </main>
  );
}