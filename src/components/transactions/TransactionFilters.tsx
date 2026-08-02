import { FiSearch } from "react-icons/fi";

type TransactionFiltersProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
};

function TransactionFilters({
  searchTerm,
  onSearchChange,
  selectedType,
  onTypeChange,
}: TransactionFiltersProps) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3">
        <FiSearch className="text-slate-500" />

        <input
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search transactions..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
        />
      </div>

      <select
        value={selectedType}
        onChange={(event) => onTypeChange(event.target.value)}
        className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-300 outline-none"
      >
        <option value="all">All Transactions</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
  );
}

export default TransactionFilters;
