"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DashboardCard } from "@/components/DashboardCard";
import {
  getDailyLogs,
  getLogsForCurrentMonth,
  getNightsAwayForCurrentMonth,
} from "@/lib/localLogs";
import {
  getCurrentMonthExpenseTotal,
  getUnreimbursedExpenseTotal,
} from "@/lib/localExpenses";
import { DailyLog } from "@/lib/types";

function formatMoney(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function HomePage() {
  const [allLogs, setAllLogs] = useState<DailyLog[]>([]);
  const [currentMonthLogs, setCurrentMonthLogs] = useState<DailyLog[]>([]);
  const [nightsAway, setNightsAway] = useState(0);
  const [currentMonthExpenseTotal, setCurrentMonthExpenseTotal] = useState(0);
  const [unreimbursedExpenseTotal, setUnreimbursedExpenseTotal] = useState(0);

  useEffect(() => {
    const logs = getDailyLogs();
    const monthLogs = getLogsForCurrentMonth();
    const monthNightsAway = getNightsAwayForCurrentMonth();
    const monthExpenses = getCurrentMonthExpenseTotal();
    const unreimbursedExpenses = getUnreimbursedExpenseTotal();

    setAllLogs(logs);
    setCurrentMonthLogs(monthLogs);
    setNightsAway(monthNightsAway);
    setCurrentMonthExpenseTotal(monthExpenses);
    setUnreimbursedExpenseTotal(unreimbursedExpenses);
  }, []);

  const mostRecentLogs = allLogs.slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <section className="rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-xl shadow-black/30 sm:p-8">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-300">
          OTR Daily Tracker
        </p>

        <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
          Track every road day before tax time becomes a mess.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          A simple mobile log for Chad to record where he started, where he
          stopped, whether he slept away from home, load details, miles,
          delays, and notes.
        </p>

        <div className="mt-6 grid gap-3 sm:flex">
          <Link
            href="/logs/new"
            className="rounded-2xl border border-lime-400/60 bg-slate-950 px-5 py-4 text-center text-base font-black text-lime-300 transition hover:border-lime-300 hover:bg-slate-900 hover:text-lime-200"
          >
            Add Log
          </Link>

          <Link
            href="/expenses/new"
            className="rounded-2xl border border-lime-400/60 bg-slate-950 px-5 py-4 text-center text-base font-black text-lime-300 transition hover:border-lime-300 hover:bg-slate-900 hover:text-lime-200"
          >
            Add Expense
          </Link>

          <Link
            href="/logs"
            className="rounded-2xl border border-slate-700 px-5 py-4 text-center text-base font-black text-white transition hover:border-slate-500 hover:bg-slate-900"
          >
            View Logs
          </Link>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <DashboardCard
          label="Total Logs"
          value={allLogs.length}
          helperText="All daily records saved on this device."
        />

        <DashboardCard
          label="This Month"
          value={currentMonthLogs.length}
          helperText="Daily logs saved for the current month."
        />

        <DashboardCard
          label="Nights Away"
          value={nightsAway}
          helperText="Current month nights marked away from home."
        />
      </section>

      <section className="mt-4 grid gap-4 sm:grid-cols-2">
        <DashboardCard
          label="This Month Expenses"
          value={formatMoney(currentMonthExpenseTotal)}
          helperText="Road expenses saved for the current month."
        />

        <DashboardCard
          label="Unreimbursed Total"
          value={formatMoney(unreimbursedExpenseTotal)}
          helperText="Reimbursable expenses not yet marked reimbursed."
        />
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/logs"
          className="rounded-3xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-600"
        >
          <p className="text-sm font-black uppercase tracking-wide text-lime-300">
            Daily Logs
          </p>
          <h2 className="mt-2 text-2xl font-black text-white">
            View saved road logs
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Review start/end locations, nights away, load numbers, miles,
            shippers, receivers, and notes.
          </p>
        </Link>

        <Link
          href="/expenses"
          className="rounded-3xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-600"
        >
          <p className="text-sm font-black uppercase tracking-wide text-lime-300">
            Expenses
          </p>
          <h2 className="mt-2 text-2xl font-black text-white">
            Track road spending
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Save meals, parking, showers, laundry, tools, supplies, lodging,
            and reimbursement notes.
          </p>
        </Link>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-slate-400">
              Recent Logs
            </p>
            <h2 className="mt-1 text-2xl font-black text-white">
              Latest road records
            </h2>
          </div>

          <Link
            href="/logs"
            className="text-sm font-bold text-lime-300 hover:text-lime-200"
          >
            View all
          </Link>
        </div>

        {mostRecentLogs.length > 0 ? (
          <div className="space-y-3">
            {mostRecentLogs.map((log) => (
              <Link
                key={log.id}
                href="/logs"
                className="block rounded-3xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-600"
              >
                <p className="text-sm font-bold text-lime-300">{log.date}</p>

                <p className="mt-2 text-lg font-black text-white">
                  {log.startLocation || "Start not entered"} →{" "}
                  {log.endLocation || "End not entered"}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Load #{log.loadNumber || "—"} · Miles {log.milesDriven || "—"}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/50 p-6 text-center">
            <p className="text-lg font-black text-white">No logs yet.</p>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Start with today&apos;s log. Even a basic record is better than
              trying to remember everything months later.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}