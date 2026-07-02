import { Card } from "@/components/ui/card";

export function LoadingSkeleton() {
  return (
    <div className="grid gap-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card key={index} className="animate-pulse">
          <div className="grid gap-4">
            <div className="h-4 w-1/2 rounded bg-[var(--color-muted)]" />
            <div className="h-3 w-1/3 rounded bg-[var(--color-muted)]" />
            <div className="h-9 w-full rounded-xl bg-[var(--color-muted)]" />
          </div>
        </Card>
      ))}
    </div>
  );
}
