import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { useTransactions } from "../../hooks/useTransactions";
import type { Transaction } from "../../types/transaction";

type TransactionItemProps = {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
};

function TransactionItem({ 
  transaction, 
  onEdit,
 }: TransactionItemProps) {
  const isIncome = transaction.type === "income";
  const { deleteTransaction } = useTransactions();

  return (
    <div className="flex items-center justify-between border-b border-slate-800 py-4 last:border-none">
      <div>
        <p className="text-sm font-medium text-white">{transaction.title}</p>

        <p className="mt-1 text-xs text-slate-500">
          {transaction.category} · {transaction.date}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <p
          className={
            isIncome
              ? "text-sm font-semibold text-emerald-400"
              : "text-sm font-semibold text-rose-400"
          }
        >
          {isIncome ? "+" : "-"}${transaction.amount.toLocaleString()}
        </p>

        <button
          type="button"
          onClick={() => {
            if (window.confirm("Are you sure want to delete this transaction?")){
                deleteTransaction(transaction.id);
            }
            }}
          aria-label={`Delete ${transaction.title}`}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-rose-400"
        >
          <FiTrash2 size={17} />
        </button>
        <button
          type="button"
          onClick={() => onEdit(transaction)}
          aria-label={`Edit ${transaction.title}`}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-indigo-400"
        >
          <FiEdit2 size={17} />
        </button>
      </div>
    </div>
  );
}

export default TransactionItem;
