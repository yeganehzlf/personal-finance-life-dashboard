import AddTransactionForm from "../components/transactions/AddTransactionForm";

function Finance() {
  return (
    <main className="flex-1 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">Finance</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your income and expenses.
        </p>
      </div>

      <div className="max-w-3xl">
        <AddTransactionForm />
      </div>
    </main>
  );
}

export default Finance;