"use client";

import { useEffect, useState } from "react";
import { deleteDailyLog, getDailyLogs } from "@/lib/localLogs";
import { DailyLog } from "@/lib/types";

function formatDate(dateValue: string) {
  const date = new Date(`${dateValue}T00:00:00`);

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function LogList() {
  const [logs, setLogs] = useState<DailyLog[]>([]);

  useEffect(() => {
    setLogs(getDailyLogs());
  }, []);

  function handleDeleteLog(id: string) {
    const confirmed = window.confirm("Delete this daily log?");

    if (!confirmed) {
      return;
    }

    deleteDailyLog(id);
    setLogs(getDailyLogs());
  }

  if (logs.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center">
        <p className="text-lg font-black text-white">No logs saved yet.</p>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Add Chad&apos;s first daily road log to start building a useful tax
          and trucking record.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {logs.map((log) => (
        <article
          key={log.id}
          className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-lg shadow-black/20"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-lime-300">
                {formatDate(log.date)}
              </p>

              <h2 className="mt-2 text-xl font-black text-white">
                {log.startLocation || "Start not entered"} →{" "}
                {log.endLocation || "End not entered"}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleDeleteLog(log.id)}
              className="rounded-full border border-red-900/70 px-3 py-2 text-xs font-bold text-red-300 transition hover:bg-red-950/50"
            >
              Delete
            </button>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <p>
              <span className="font-bold text-slate-100">Slept away:</span>{" "}
              {log.sleptAwayFromHome ? "Yes" : "No"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Sleep location:</span>{" "}
              {log.sleepLocation || "—"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Load #:</span>{" "}
              {log.loadNumber || "—"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Miles:</span>{" "}
              {log.milesDriven || "—"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Truck #:</span>{" "}
              {log.truckNumber || "—"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Trailer #:</span>{" "}
              {log.trailerNumber || "—"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Shipper:</span>{" "}
              {log.shipper || "—"}
            </p>

            <p>
              <span className="font-bold text-slate-100">Receiver:</span>{" "}
              {log.receiver || "—"}
            </p>
          </div>

          {log.delayNotes ? (
            <div className="mt-4 rounded-2xl border border-amber-800/50 bg-amber-950/30 p-4">
              <p className="text-sm font-black text-amber-200">
                Delay / detention notes
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-amber-100/90">
                {log.delayNotes}
              </p>
            </div>
          ) : null}

          {log.generalNotes ? (
            <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-950 p-4">
              <p className="text-sm font-black text-slate-200">
                General notes
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                {log.generalNotes}
              </p>
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}