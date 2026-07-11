import { FiCheck, FiX } from "react-icons/fi";
import { habitsData } from "../../data/habitsData";

function HabitSummary() {
    const completedCount = habitsData.filter(
        (habit) => habit.completed
    ).length;

    return (
        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-white">Habit Summary</h2>
                <p className="mt-1 text-sm text-slate-500">
                    {completedCount} of {habitsData.length} habits completed today
                </p>
            </div>

            <div className="space-y-3">
                {habitsData.map((habit) =>(
                    <div 
                        key={habit.id}
                        className="flex item-center justify-between rounded-xl bg-slate-950/60 px-4 py-3"
                    >
                        <span className="text-sm text-slate-300">{habit.title}</span>

                        <div
                            className={
                                habit.completed
                                    ? "flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400"

                  : "flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/10 text-rose-400"
                            }
                    >
                        {habit.completed ? <FiCheck /> : <FiX />}
                    </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default HabitSummary;