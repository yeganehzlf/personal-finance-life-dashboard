import KpiCard from "../components/KpiCard";
import { dashboardCards } from "../data/dashboardCards";
import IncomeExpenseChart from "../components/charts/IncomeExpenseChart";
import ExpenseCategoryChart from "../components/charts/ExpenseCategoryChart";

function Dashboard() {
  return (
    <main className="flex-1 p-6">
      <div  className="mb-6">
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">
          Track your money, goals, habits, and career in one place.
        </p>
      </div>

      <section className="grid grid-cols-3 gap-3">
        {dashboardCards.map((card) => (
          <KpiCard
            key={card.id}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            icon={card.icon}
          />
        ))}
      </section>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <IncomeExpenseChart />
        </div>

        <ExpenseCategoryChart />
      </div>
    </main>
  );
}

export default Dashboard;