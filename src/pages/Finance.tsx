import { useState } from "react";
import type { Transaction } from "../types/transaction";
import AddTransactionForm from "../components/transactions/AddTransactionForm";
import TransactionList from "../components/transactions/TransactionList";

function Finance() {
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);
  return (
    <main className="flex-1 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">Finance</h1>

        <p className="mt-1 text-sm text-slate-400">
          Manage your income and expenses.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <AddTransactionForm
          editingTransaction={editingTransaction}
          onCancelEdit={() => setEditingTransaction(null)}
        />
        <TransactionList onEdit={setEditingTransaction} />
      </div>
    </main>
  );
}

export default Finance;
