import { Activity, CheckCircle2, Clock3, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const metrics = [
  { title: "Total Todos", value: "24", icon: ListChecks, tone: "neutral" as const },
  { title: "Completed", value: "13", icon: CheckCircle2, tone: "success" as const },
  { title: "Pending", value: "11", icon: Clock3, tone: "warning" as const },
];

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">Dashboard</h1>
        <p className="mt-1 text-sm text-[var(--color-text-subtle)]">
          Track activity and overview of your todo workspace.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.title} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[var(--color-text-subtle)]">{metric.title}</p>
                <p className="mt-2 text-3xl font-bold text-[var(--color-text)]">{metric.value}</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--color-muted)] text-[var(--color-text-subtle)]">
                <Icon className="h-5 w-5" />
              </span>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Team Activity</h2>
          <ul className="mt-4 grid gap-3 text-sm text-[var(--color-text-subtle)]">
            <li className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[var(--color-brand)]" />
              Priya completed Design onboarding flow
            </li>
            <li className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[var(--color-brand)]" />
              Arun added Draft release notes
            </li>
            <li className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[var(--color-brand)]" />
              Nila updated Sprint planning checklist
            </li>
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-[var(--color-text)]">Quick Status</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="success">On Track</Badge>
            <Badge variant="neutral">2 Reviews Pending</Badge>
            <Badge variant="warning">1 Escalation</Badge>
          </div>
        </Card>
      </section>
    </div>
  );
}
