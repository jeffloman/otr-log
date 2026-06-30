import Link from "next/link";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="leading-tight">
          <p className="text-lg font-black tracking-tight text-white">
            Chad OTR Log
          </p>
          <p className="text-xs font-medium text-slate-400">
            Daily road records
          </p>
        </Link>

        <nav className="flex items-center gap-2 text-sm font-semibold">
          <Link
            href="/logs"
            className="rounded-full border border-slate-700 px-3 py-2 text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            Logs
          </Link>

          <Link
            href="/expenses"
            className="rounded-full border border-slate-700 px-3 py-2 text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            Expenses
          </Link>
        </nav>
      </div>
    </header>
  );
}