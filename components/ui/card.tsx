import { cn } from "@/lib/utils";

export default function Card({
  className,
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-2xl border border-white/10 bg-slate-900/70 p-6", className)}>
      {children}
    </div>
  );
}
