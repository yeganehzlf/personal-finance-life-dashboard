import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { incomeExpenseData } from "../../data/incomeExpenseData";

function IncomeExpenseChart() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-white">
          Income vs Expenses
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Monthly financial performance
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={incomeExpenseData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />

            <XAxis
              dataKey="month"
              stroke="#64748B"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#64748B"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0F172A",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="income"
              stroke="#6366F1"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#F43F5E"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default IncomeExpenseChart;