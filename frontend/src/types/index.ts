export type Role = "ADMIN" | "USER";

export type TodoStatus = "COMPLETED" | "PENDING";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
}

export interface TodoItem {
  id: string;
  title: string;
  createdAt: string;
  status: TodoStatus;
  ownerId: string;
}
