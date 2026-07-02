import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function LoadingTodosPage() {
  return (
    <div className="grid gap-6">
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">Todo Management</h1>
        <p className="mt-1 text-sm text-[var(--color-text-subtle)]">Loading todos...</p>
      </section>
      <LoadingSkeleton />
    </div>
  );
}
