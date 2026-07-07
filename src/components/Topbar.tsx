import { FiSearch, FiCalendar, FiBell } from "react-icons/fi";

function Topbar() {
  return (
    <header className="h-16 border-b border-slate-800 px-6 flex items-center justify-between bg-slate-950/80">
      <div>
        <p className="text-sm text-slate-500">Personal Finance</p>
        <h1 className="text-sm font-medium text-white">
          Personal Finance & Life Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex h-9 w-64 items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 text-slate-500">
          <FiSearch size={16} />
          <span className="text-sm">Search anything...</span>
        </div>

        <button className="flex h-9 items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 text-sm text-slate-400">
          <FiCalendar size={16} />
          This Month
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400">
          <FiBell size={16} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500 text-sm font-semibold text-white">
          Y
        </div>
      </div>
    </header>
  );
}

export default Topbar;