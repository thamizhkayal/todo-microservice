import type { TodoItem } from "@/types";
import { axiosInstance } from "@/lib/axios-instance";

interface TodoApiResponse {
  _id: string;
  title: string;
  completed?: boolean;
  userId: string;
  createdAt?: string;
}

function normalizeTodo(todo: TodoApiResponse): TodoItem {
  return {
    id: todo._id,
    title: todo.title,
    createdAt: todo.createdAt ? new Date(todo.createdAt).toLocaleDateString() : "",
    status: todo.completed ? "COMPLETED" : "PENDING",
    ownerId: todo.userId,
  };
}

export const todoService = {
  async getTodos(): Promise<TodoItem[]> {
    const response = await axiosInstance.get<TodoApiResponse[]>("/api/v1/todos");
    return response.data.map(normalizeTodo);
  },

  async createTodo(title: string): Promise<TodoItem> {
    const response = await axiosInstance.post<TodoApiResponse>("/api/v1/todos", { title });
    return normalizeTodo(response.data);
  },

  async completeTodo(todoId: string): Promise<TodoItem> {
    const response = await axiosInstance.put<TodoApiResponse>(`/api/v1/todos/${todoId}`);
    return normalizeTodo(response.data);
  },

  async deleteTodo(todoId: string): Promise<void> {
    await axiosInstance.delete(`/api/v1/todos/${todoId}`);
  },
};