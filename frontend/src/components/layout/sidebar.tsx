"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListTodo } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/todos", label: "Todos", icon: ListTodo },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 border-r border-[var(--color-border)] bg-white px-4 py-6 md:block">
      <div className="mb-8 px-2">
        <h1 className="text-xl font-bold tracking-tight text-[var(--color-text)]">TaskOrbit</h1>
        <p className="text-sm text-[var(--color-text-subtle)]">Todo Management</p>
      </div>

      <nav className="grid gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-[var(--color-brand-soft)] text-[var(--color-brand-strong)]"
                  : "text-[var(--color-text-subtle)] hover:bg-[var(--color-muted)]",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
