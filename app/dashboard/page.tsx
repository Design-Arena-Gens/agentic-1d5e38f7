import Card from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { fetchDashboardOverview } from "@/lib/dashboard-service";

export default async function DashboardPage() {
  const data = await fetchDashboardOverview();

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold">Performance overview</h1>
        <p className="mt-2 text-sm text-slate-400">
          Track sales velocity, affiliate health, and revenue distribution across your network.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {data.metrics.map((metric) => (
            <Card key={metric.name} className="space-y-3">
              <p className="text-sm text-slate-400">{metric.name}</p>
              <p className="text-2xl font-semibold">
                {metric.name.includes("Affiliates")
                  ? metric.value.toLocaleString()
                  : formatCurrency(metric.value)}
              </p>
              <p
                className={`text-xs font-medium ${
                  metric.delta >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {metric.delta >= 0 ? "▲" : "▼"} {Math.abs(metric.delta)}% this month
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Recent orders</h2>
              <p className="text-xs text-slate-400">Latest purchases across your storefront.</p>
            </div>
            <button className="text-sm text-brand-300 hover:text-brand-200">View all</button>
          </header>
          <div className="mt-6 space-y-4">
            {data.recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                <div>
                  <p className="text-sm font-medium">{order.product}</p>
                  <p className="text-xs text-slate-400">
                    {order.customer} • {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{formatCurrency(order.amount)}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-400">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-xl font-semibold">Downline health</h2>
          <p className="text-xs text-slate-400">Monitor active affiliates across depth levels.</p>
          <div className="mt-6 space-y-3">
            {data.downline.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-900/80 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold">{member.name}</p>
                  <p className="text-xs text-slate-400">
                    Level {member.level} • ID {member.id}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    member.active ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  {member.active ? "Active" : "Dormant"}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
