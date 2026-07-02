import { Plus, Search } from "lucide-react";
import { TodoCard } from "@/components/todo/todo-card";
import { ConfirmationDeleteModal } from "@/components/ui/confirmation-delete-modal";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { role, todos, currentUser } from "@/lib/mock-data";

const isDeleteModalOpen = false;

export default function TodosPage() {
  const hasTodos = todos.length > 0;

  return (
    <>
      <div className="grid gap-6">
        <section>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">Todo Management</h1>
          <p className="mt-1 text-sm text-[var(--color-text-subtle)]">
            Manage all todo items with role-based controls.
          </p>
        </section>

        <section className="grid gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)] md:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-[14px] h-4 w-4 text-[var(--color-text-muted)]" />
            <Input id="search" placeholder="Search todos..." className="pl-10" />
          </div>

          <select
            className="h-11 rounded-xl border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-brand)]"
            defaultValue="All"
            aria-label="Filter Todos"
          >
            <option>All</option>
            <option>Completed</option>
            <option>Pending</option>
          </select>

          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Todo
          </Button>
        </section>

        <section className="grid gap-4">
          {hasTodos ? (
            todos.map((todo) => {
              const isOwner = todo.ownerId === currentUser.id;

              return <TodoCard key={todo.id} todo={todo} role={role} isOwner={isOwner} />;
            })
          ) : (
            <EmptyState
              title="No todos found"
              description="Try changing filters or create a new todo to get started."
            />
          )}
        </section>
      </div>

      <ConfirmationDeleteModal open={isDeleteModalOpen} todoTitle={todos[0]?.title} />
    </>
  );
}
