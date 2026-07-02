"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListTodo, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/todos", label: "Todos", icon: ListTodo },
];

export function MobileMenu() {
  const pathname = usePathname();

  return (
    <div className="border-b border-[var(--color-border)] bg-white px-4 py-3 md:hidden">
      <div className="mb-3 flex items-center gap-2 text-[var(--color-text)]">
        <Menu className="h-4 w-4" />
        <span className="text-sm font-semibold">Menu</span>
      </div>
      <nav className="flex flex-wrap gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium",
                active
                  ? "bg-[var(--color-brand-soft)] text-[var(--color-brand-strong)]"
                  : "bg-[var(--color-muted)] text-[var(--color-text-subtle)]",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
