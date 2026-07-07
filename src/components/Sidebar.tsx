import { sidebarItems } from "../data/sidebarItems";

function Sidebar() {
    return(
        <aside className="w-[280px] min-h-screen bg-slate-900 border-r border-slate-800 p-5">
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-white">LifeOS</h2>
                <p className="text-xs text-slate-500">Personal command center</p>
            </div>

            <nav className="space-y-1">
                {sidebarItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            className="flex w-flex item-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"    
                        >
                            <Icon size={18} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}

export default Sidebar;