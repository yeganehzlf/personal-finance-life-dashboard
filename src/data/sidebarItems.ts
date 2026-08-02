import {
  FiBarChart2,
  FiBookOpen,
  FiBriefcase,
  FiCheckSquare,
  FiCreditCard,
  FiHome,
  FiSettings,
  FiTarget,
} from "react-icons/fi";

export const sidebarItems = [
  {
    id: 1,
    label: "Dashboard",
    path: "/dashboard",
    icon: FiHome,
  },
  {
    id: 2,
    label: "Finance",
    path: "/finance",
    icon: FiCreditCard,
  },
  {
    id: 3,
    label: "Goals",
    path: "/goals",
    icon: FiTarget,
  },
  {
    id: 4,
    label: "Learning",
    path: "/learning",
    icon: FiBookOpen,
  },
  {
    id: 5,
    label: "Habits",
    path: "/habits",
    icon: FiCheckSquare,
  },
  {
    id: 6,
    label: "Career",
    path: "/career",
    icon: FiBriefcase,
  },
  {
    id: 7,
    label: "Analytics",
    path: "/analytics",
    icon: FiBarChart2,
  },
  {
    id: 8,
    label: "Profile",
    path: "/profile",
    icon: FiSettings,
  },
];