import {
  FiDollarSign,
  FiCreditCard,
  FiTrendingDown,
  FiTarget,
  FiCheckCircle,
  FiActivity,
} from "react-icons/fi";

export const dashboardCards = [
  {
    id: 1,
    title: "Current Balance",
    value: "$4,280",
    subtitle: "+12% from last month",
    icon: FiDollarSign,
  },
  {
    id: 2,
    title: "Monthly Expenses",
    value: "$1,940",
    subtitle: "64% of monthly budget",
    icon: FiCreditCard,
  },
  {
    id: 3,
    title: "Biggest Money Leak",
    value: "Coffee",
    subtitle: "$168 spent this month",
    icon: FiTrendingDown,
  },
  {
    id: 4,
    title: "Savings Progress",
    value: "68%",
    subtitle: "Emergency fund goal",
    icon: FiTarget,
  },
  {
    id: 5,
    title: "Today's Focus",
    value: "React + Workout",
    subtitle: "2 of 4 tasks completed",
    icon: FiCheckCircle,
  },
  {
    id: 6,
    title: "Financial Health Score",
    value: "82/100",
    subtitle: "Good financial condition",
    icon: FiActivity,
  },
];