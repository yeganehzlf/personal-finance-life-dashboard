import type { IconType } from "react-icons";

type KpiCardProps = {
  title: string;
  value: string;
  subtitle: string;
  icon: IconType;
};

function KpiCard({ title, value, subtitle, icon: Icon }: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
          <Icon size={20} />
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white">{value}</h3>
      <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

export default KpiCard;