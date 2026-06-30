import Link from "next/link";
import { ExpenseForm } from "@/components/ExpenseForm";

export default function NewExpensePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/expenses"
          className="text-sm font-bold text-lime-300 hover:text-lime-200"
        >
          ← Back to Expenses
        </Link>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
          Add Expense
        </h1>

        <p className="mt-3 text-base leading-7 text-slate-400">
          Track road expenses, reimbursements, and notes while they are still
          fresh.
        </p>
      </div>

      <ExpenseForm />
    </main>
  );
}