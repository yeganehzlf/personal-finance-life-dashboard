import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Transaction } from "../types/transaction";
import {
  getTransactions,
  saveTransactions,
} from "../services/localStorage";

type TransactionContextValue = {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
};

export const TransactionContext =
  createContext<TransactionContextValue | undefined>(undefined);

type TransactionProviderProps = {
  children: ReactNode;
};

export function TransactionProvider({
  children,
}: TransactionProviderProps) {
  const [transactions, setTransactions] = useState<Transaction[]>(
    () => getTransactions()
  );

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  function addTransaction(transaction: Transaction) {
    setTransactions((currentTransactions) => [
      transaction,
      ...currentTransactions,
    ]);
  }
  function deleteTransaction(id: string) {
      setTransactions((currentTransactions) => 
        currentTransactions.filter(
          (transaction) => transaction.id !== id
        )
      );
    }

  return (
    <TransactionContext.Provider
      value={{ 
        transactions,
        addTransaction, 
        deleteTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}