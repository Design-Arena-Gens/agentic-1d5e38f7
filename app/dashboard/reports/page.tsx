import Card from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

const performance = [
  { title: "Level 1 volume", value: 62890.56, delta: 12.3 },
  { title: "Level 2 volume", value: 35450.21, delta: 8.7 },
  { title: "Level 3 volume", value: 18650.12, delta: -2.4 },
  { title: "Fast start bonuses", value: 7820, delta: 18.9 }
];

const payoutMix = [
  { channel: "Stripe Instant", share: 54 },
  { channel: "ACH Transfer", share: 32 },
  { channel: "Crypto Wallet", share: 11 },
  { channel: "Manual Checks", share: 3 }
];

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Analytics & reports</h1>
        <p className="mt-2 text-sm text-slate-400">
          Drill into multi-level performance, commission velocity, and payout mix.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-6">
          <h2 className="text-lg font-semibold">Level performance</h2>
          <div className="space-y-4">
            {performance.map((item) => (
              <div key={item.title} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-slate-400">
                    {item.delta >= 0 ? "▲" : "▼"} {Math.abs(item.delta)}% vs last month
                  </p>
                </div>
                <p className="text-lg font-semibold">{formatCurrency(item.value)}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-6">
          <h2 className="text-lg font-semibold">Payout distribution</h2>
          <div className="space-y-4">
            {payoutMix.map((item) => (
              <div key={item.channel} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.channel}</span>
                  <span className="font-semibold text-brand-200">{item.share}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-brand-500"
                    style={{ width: `${item.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
