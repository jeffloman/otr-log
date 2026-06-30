import Link from "next/link";
import { DailyLogForm } from "@/components/DailyLogForm";

export default function NewLogPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm font-bold text-lime-300 hover:text-lime-200"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
          Add Daily Log
        </h1>

        <p className="mt-3 text-base leading-7 text-slate-400">
          Record the details Chad may need later for taxes, reimbursements,
          payroll questions, detention notes, and general trip history.
        </p>
      </div>

      <DailyLogForm />
    </main>
  );
}