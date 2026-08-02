import type { Transaction } from "../types/transaction";

const STORAGE_KEY = "transactions";

export const getTransactions = (): Transaction[] => {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) return [];

    return JSON.parse(data);
};

export const saveTransactions = (
    transactions: Transaction[]
): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    
};