import { goalsData } from "../../data/goalsData";

function GoalsProgress() {
    return (
        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-white">Goals Progress</h2>
                <p className="mt-1 text-sm text-slate-500">
                    Progress across your main goals
                </p>
            </div>
            <div className="space-y-5">
                {goalsData.map((goal) => (
                    <div key={goal.id}>
                        <div className="mb-2 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-white">{goal.title}</p>
                                <p className="mt-1 text-xs text-slate-500">{goal.status}</p>
                            </div>
                            <span className="text-sm font-semibold text-indigo-400">
                                {goal.progress}%
                            </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                            <div 
                                className="h-full overflow-hidden rounded-full bg-slate-800" 
                                style={{ width: `${goal.progress}%` }}    
                            />
                        </div>
                        </div>
                ))}
            </div>
        </section>
    );
}

export default GoalsProgress;