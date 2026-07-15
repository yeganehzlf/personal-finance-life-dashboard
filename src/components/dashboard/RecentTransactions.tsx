import { useTransactions } from "../../hooks/useTransactions";

function RecentTransactions() {
  const { transactions } = useTransactions();
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Recent Transactions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your latest financial activity
          </p>
        </div>

        <button className="text-sm font-medium text-indigo-400">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between border-b border-slate-800 pb-4 last:border-none last:pb-0"
          >
            <div>
              <p className="text-sm font-medium text-white">
                {transaction.title}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {transaction.category} · {transaction.date}
              </p>
            </div>

            <p
              className={
                transaction.type === "income"
                  ? "text-sm font-semibold text-emerald-400"
                  : "text-sm font-semibold text-rose-400"
              }
            >
              {transaction.type === "income" ? "+" : "-"}$
              {transaction.amount.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentTransactions;