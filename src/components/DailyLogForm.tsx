"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { saveDailyLog } from "@/lib/localLogs";
import { DailyLog } from "@/lib/types";

function getTodayDateValue() {
  return new Date().toISOString().slice(0, 10);
}

export function DailyLogForm() {
  const router = useRouter();

  const [date, setDate] = useState(getTodayDateValue());
  const [startLocation, setStartLocation] = useState("");
  const [endLocation, setEndLocation] = useState("");
  const [sleptAwayFromHome, setSleptAwayFromHome] = useState(true);
  const [sleepLocation, setSleepLocation] = useState("");
  const [loadNumber, setLoadNumber] = useState("");
  const [truckNumber, setTruckNumber] = useState("");
  const [trailerNumber, setTrailerNumber] = useState("");
  const [milesDriven, setMilesDriven] = useState("");
  const [shipper, setShipper] = useState("");
  const [receiver, setReceiver] = useState("");
  const [delayNotes, setDelayNotes] = useState("");
  const [generalNotes, setGeneralNotes] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newLog: DailyLog = {
      id: crypto.randomUUID(),
      date,
      startLocation: startLocation.trim(),
      endLocation: endLocation.trim(),
      sleptAwayFromHome,
      sleepLocation: sleepLocation.trim(),
      loadNumber: loadNumber.trim(),
      truckNumber: truckNumber.trim(),
      trailerNumber: trailerNumber.trim(),
      milesDriven: milesDriven.trim(),
      shipper: shipper.trim(),
      receiver: receiver.trim(),
      delayNotes: delayNotes.trim(),
      generalNotes: generalNotes.trim(),
      createdAt: new Date().toISOString(),
    };

    saveDailyLog(newLog);
    router.push("/logs");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <label className="block text-sm font-bold text-slate-200">
          Date
        </label>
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
            Started day in
          </label>
          <input
            type="text"
            value={startLocation}
            onChange={(event) => setStartLocation(event.target.value)}
            placeholder="Mobile, AL"
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Ended day in
          </label>
          <input
            type="text"
            value={endLocation}
            onChange={(event) => setEndLocation(event.target.value)}
            placeholder="Atlanta, GA"
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
          />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <p className="text-sm font-bold text-slate-200">
          Slept away from home?
        </p>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSleptAwayFromHome(true)}
            className={`rounded-2xl px-4 py-3 text-base font-black transition ${
              sleptAwayFromHome
                ? "bg-lime-400 text-slate-950"
                : "border border-slate-700 bg-slate-950 text-slate-300"
            }`}
          >
            Yes
          </button>

          <button
            type="button"
            onClick={() => setSleptAwayFromHome(false)}
            className={`rounded-2xl px-4 py-3 text-base font-black transition ${
              !sleptAwayFromHome
                ? "bg-lime-400 text-slate-950"
                : "border border-slate-700 bg-slate-950 text-slate-300"
            }`}
          >
            No
          </button>
        </div>

        <label className="mt-5 block text-sm font-bold text-slate-200">
          Sleep location / truck stop
        </label>
        <input
          type="text"
          value={sleepLocation}
          onChange={(event) => setSleepLocation(event.target.value)}
          placeholder="Pilot, Lebanon, TN"
          className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Load #
          </label>
          <input
            type="text"
            value={loadNumber}
            onChange={(event) => setLoadNumber(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none focus:border-lime-400"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Truck #
          </label>
          <input
            type="text"
            value={truckNumber}
            onChange={(event) => setTruckNumber(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none focus:border-lime-400"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Trailer #
          </label>
          <input
            type="text"
            value={trailerNumber}
            onChange={(event) => setTrailerNumber(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none focus:border-lime-400"
          />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <label className="block text-sm font-bold text-slate-200">
          Miles driven
        </label>
        <input
          type="number"
          value={milesDriven}
          onChange={(event) => setMilesDriven(event.target.value)}
          placeholder="425"
          className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Shipper
          </label>
          <input
            type="text"
            value={shipper}
            onChange={(event) => setShipper(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none focus:border-lime-400"
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
          <label className="block text-sm font-bold text-slate-200">
            Receiver
          </label>
          <input
            type="text"
            value={receiver}
            onChange={(event) => setReceiver(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none focus:border-lime-400"
          />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <label className="block text-sm font-bold text-slate-200">
          Delay / detention notes
        </label>
        <textarea
          value={delayNotes}
          onChange={(event) => setDelayNotes(event.target.value)}
          rows={4}
          placeholder="Waited 3 hours at shipper..."
          className="mt-2 w-full resize-none rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
        />
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
        <label className="block text-sm font-bold text-slate-200">
          General notes
        </label>
        <textarea
          value={generalNotes}
          onChange={(event) => setGeneralNotes(event.target.value)}
          rows={4}
          placeholder="Weather, parking, route issues, anything important..."
          className="mt-2 w-full resize-none rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none placeholder:text-slate-600 focus:border-lime-400"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-3xl bg-lime-400 px-5 py-4 text-lg font-black text-slate-950 shadow-lg shadow-lime-400/10 transition hover:bg-lime-300"
      >
        Save Daily Log
      </button>
    </form>
  );
}