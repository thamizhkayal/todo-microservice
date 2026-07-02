import type { Role, TodoItem, UserProfile } from "@/types";

export const role: Role = "ADMIN";

export const currentUser: UserProfile = {
  id: "u-01",
  name: "Priya Raman",
  email: "priya@saasflow.io",
  avatar: "PR",
  role,
};

export const todos: TodoItem[] = [
  {
    id: "t-01",
    title: "Finalize onboarding checklist for new clients",
    createdAt: "2026-06-18",
    status: "PENDING",
    ownerId: "u-01",
  },
  {
    id: "t-02",
    title: "Review API integration docs with product team",
    createdAt: "2026-06-21",
    status: "COMPLETED",
    ownerId: "u-02",
  },
  {
    id: "t-03",
    title: "Prepare Q3 dashboard performance report",
    createdAt: "2026-06-28",
    status: "PENDING",
    ownerId: "u-01",
  },
];
