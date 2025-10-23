import { cn } from "@/lib/utils";
import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
};

export default function Select({ label, className, error, children, ...props }: SelectProps) {
  return (
    <label className="block space-y-2 text-sm">
      {label ? <span className="font-medium text-slate-200">{label}</span> : null}
      <select
        className={cn(
          "w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2 text-base text-white focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/50",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-rose-400">{error}</span> : null}
    </label>
  );
}
