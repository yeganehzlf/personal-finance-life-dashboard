export type TransactionType = "income" | "expense";

export type TransactionCategory =
  | "Salary"
  | "Coffee"
  | "Cigarette"
  | "Restaurant"
  | "Transportation"
  | "Shopping"
  | "Beauty"
  | "Gym"
  | "Education"
  | "Health"
  | "Business"
  | "Office"
  | "Subscriptions"
  | "Others";

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
  description?: string;
};