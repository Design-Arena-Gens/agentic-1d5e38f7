import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { samplePayouts } from "@/lib/sample-data";
import { formatCurrency } from "@/lib/utils";

export default function PayoutsPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold">Payout center</h1>
        <p className="mt-2 text-sm text-slate-400">
          Submit payout requests and review Stripe settlement history.
        </p>
      </header>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">New payout request</h2>
        <form className="grid gap-4 md:grid-cols-3">
          <Input label="Amount" type="number" min="100" step="10" placeholder="500" />
          <Input label="Destination" placeholder="Stripe account • acct_12345" />
          <div className="flex items-end">
            <Button type="submit" className="w-full">
              Request Transfer
            </Button>
          </div>
        </form>
      </Card>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Recent payouts</h2>
        <div className="space-y-4">
          {samplePayouts.map((payout) => (
            <div key={payout.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-4">
              <div>
                <p className="text-sm font-semibold">{payout.id}</p>
                <p className="text-xs text-slate-400">{payout.initiatedBy}</p>
              </div>
              <p className="text-lg font-semibold text-brand-200">
                {formatCurrency(payout.amount)}
              </p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-300">
                {payout.status}
              </span>
              <p className="text-xs text-slate-400">
                {new Date(payout.processedAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
