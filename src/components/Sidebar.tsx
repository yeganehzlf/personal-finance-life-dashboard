import { NavLink } from "react-router-dom";

import { sidebarItems } from "../data/sidebarItems";

function Sidebar() {
  return (
    <aside className="min-h-screen w-[280px] border-r border-slate-800 bg-slate-900 p-5">
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white">LifeOS</h2>
        <p className="text-xs text-slate-500">
          Personal command center
        </p>
      </div>

      <nav className="space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-indigo-500/10 text-indigo-400"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;