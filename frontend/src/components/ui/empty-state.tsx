import { Inbox } from "lucide-react";
import { Card } from "@/components/ui/card";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card className="grid place-items-center gap-3 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-muted)]">
        <Inbox className="h-5 w-5 text-[var(--color-text-subtle)]" />
      </span>
      <h3 className="text-lg font-semibold text-[var(--color-text)]">{title}</h3>
      <p className="max-w-md text-sm text-[var(--color-text-subtle)]">{description}</p>
    </Card>
  );
}
