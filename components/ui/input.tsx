import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export default function Input({ className, label, hint, error, ...props }: InputProps) {
  return (
    <label className="block space-y-2 text-sm">
      {label ? <span className="font-medium text-slate-200">{label}</span> : null}
      <input
        className={cn(
          "w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2 text-base text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/50",
          className
        )}
        {...props}
      />
      {hint && !error ? <span className="text-xs text-slate-400">{hint}</span> : null}
      {error ? <span className="text-xs text-rose-400">{error}</span> : null}
    </label>
  );
}
