import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, id, ...props }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-[var(--color-text)]" htmlFor={id}>
      {label}
      <input
        id={id}
        className={cn(
          "h-11 w-full rounded-xl border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-soft)]",
          className,
        )}
        {...props}
      />
    </label>
  );
}
