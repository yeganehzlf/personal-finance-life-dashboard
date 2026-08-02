import { useState } from "react";
import { useTransactions } from "../../hooks/useTransactions";
import TransactionFilters from "./TransactionFilters";
import TransactionItem from "./TransactionItem";
import type { Transaction } from "../../types/transaction";

type TransactionListProps = {
  onEdit: (transaction: Transaction) => void;
};

function TransactionList({ onEdit }: TransactionListProps) {
  const { transactions } = useTransactions();
  const [selectedType, setSelectedType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === "all" || transaction.type === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-white">All Transactions</h2>

        <p className="mt-1 text-sm text-slate-500">
          View and manage your financial activity.
        </p>
      </div>

      <TransactionFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
      />

      {filteredTransactions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 px-4 py-10 text-center">
          <p className="text-sm text-slate-400">No transactions found.</p>
        </div>
      ) : (
        <div>
          {filteredTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TransactionList;
