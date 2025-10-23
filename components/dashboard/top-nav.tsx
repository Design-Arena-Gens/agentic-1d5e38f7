"use client";

import Button from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/hooks/use-auth";

interface TopNavProps {
  onMenuClick: () => void;
}

export default function TopNav({ onMenuClick }: TopNavProps) {
  const router = useRouter();
  const clearSession = useAuthStore((state) => state.clear);
  const simulatedBalance = 18452.35;

  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-slate-950/80 px-6 py-4 backdrop-blur">
      <div className="flex items-center gap-3">
        <button className="text-2xl lg:hidden" onClick={onMenuClick} aria-label="Open menu">
          ☰
        </button>
        <div>
          <p className="text-xs uppercase text-slate-400">Active Balance</p>
          <p className="text-lg font-semibold text-white">{formatCurrency(simulatedBalance)}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={() => router.push("/dashboard/payouts")}>
          Request Payout
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            clearSession();
            router.push("/auth/login");
          }}
        >
          Sign out
        </Button>
      </div>
    </header>
  );
}
