import { useForm } from "react-hook-form";
import { transactionCategories } from "../../constants/transactionCategories";
import type { Transaction } from "../../types/transaction";
import { useTransactions } from "../../hooks/useTransactions";
import { useState } from "react";

type AddTransactionFormData = Omit<Transaction, "id">;

function AddTransactionForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddTransactionFormData>({
    defaultValues: {
      type: "expense",
      category: "Others",
      date: new Date().toISOString().split("T")[0],
    },
  });

  const { addTransaction } = useTransactions();

  const [successMessage, setSuccessMessage] = useState("");

  function onSubmit(data: AddTransactionFormData) {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID(),
      amount: Number(data.amount),
    };

    addTransaction(newTransaction);

    setSuccessMessage("Transaction saved successfully.");

    reset();

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Add Transaction</h2>
        <p className="mt-1 text-sm text-slate-500">
          Record a new income or expense.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <label className="col-span-2">
          <span className="mb-2 block text-sm text-slate-300">Title</span>
          <input
            {...register("title", {
              required: "Title is required",
            })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
            placeholder="Office rent"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-rose-400">{errors.title.message}</p>
          )}
        </label>

        <label>
          <span className="mb-2 block text-sm text-slate-300">Amount</span>
          <input
            type="number"
            step="0.01"
            {...register("amount", {
              required: "Amount is required",
              min: {
                value: 1,
                message: "Amount must be greater than zero",
              },
              valueAsNumber: true,
            })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
            placeholder="250"
          />
          {errors.amount && (
            <p className="mt-1 text-xs text-rose-400">
              {errors.amount.message}
            </p>
          )}
        </label>

        <label>
          <span className="mb-2 block text-sm text-slate-300">Type</span>
          <select
            {...register("type")}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm text-slate-300">Category</span>
          <select
            {...register("category")}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
          >
            {transactionCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm text-slate-300">Date</span>
          <input
            type="date"
            {...register("date", {
              required: "Date is required",
            })}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
          />
        </label>

        <label className="col-span-2">
          <span className="mb-2 block text-sm text-slate-300">Description</span>
          <textarea
            {...register("description")}
            rows={3}
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-indigo-500"
            placeholder="Optional notes..."
          />
        </label>
      </div>
      {successMessage && (
        <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          {successMessage}
        </div>
      )}
      <button
        type="submit"
        className="mt-6 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
      >
        Save Transaction
      </button>
    </form>
  );
}

export default AddTransactionForm;
