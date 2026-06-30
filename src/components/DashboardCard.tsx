type DashboardCardProps = {
  label: string;
  value: string | number;
  helperText?: string;
};

export function DashboardCard({
  label,
  value,
  helperText,
}: DashboardCardProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-lg shadow-black/20">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-3 text-4xl font-black tracking-tight text-white">
        {value}
      </p>

      {helperText ? (
        <p className="mt-2 text-sm leading-6 text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
}