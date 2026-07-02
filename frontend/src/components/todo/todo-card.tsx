import { CalendarDays, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Role, TodoItem } from "@/types";

interface TodoCardProps {
  todo: TodoItem;
  role: Role;
  isOwner: boolean;
}

export function TodoCard({ todo, role, isOwner }: TodoCardProps) {
  const canEdit = role === "ADMIN" || isOwner;
  const canDelete = role === "ADMIN" || isOwner;

  return (
    <Card className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-(--color-text)">{todo.title}</h3>
        <Badge variant={todo.status === "COMPLETED" ? "success" : "warning"}>
          {todo.status === "COMPLETED" ? "Completed" : "Pending"}
        </Badge>
      </div>

      <p className="flex items-center gap-2 text-sm text-(--color-text-subtle)">
        <CalendarDays className="h-4 w-4" />
        Created on {todo.createdAt}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" className="gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Complete
        </Button>

        {canEdit ? (
          <Button variant="ghost" className="gap-2">
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
        ) : null}

        {canDelete ? (
          <Button variant="danger" className="gap-2">
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
