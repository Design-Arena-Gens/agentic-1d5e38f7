import Link from "next/link";

const features = [
  {
    title: "Affiliate Growth Engine",
    description:
      "Recruit, onboard, and manage your downline with dynamic tree visualizations and nurturing automations."
  },
  {
    title: "Unified Commerce",
    description:
      "Sell digital and physical products with real-time inventory, smart pricing, and automated fulfillment flows."
  },
  {
    title: "Commission Intelligence",
    description:
      "Track commissions across multiple levels, create bonuses, and trigger instant payout workflows."
  }
];

const ctas = [
  { href: "/auth/register", label: "Launch Your Network" },
  { href: "/dashboard", label: "View Demo Dashboard" }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24">
        <header className="flex flex-col items-start gap-6">
          <span className="rounded-full bg-brand-500/20 px-4 py-1 text-sm font-semibold text-brand-200">
            Introducing NetWeave Pro
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Scale your multi-level marketing empire with precision and trust.
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            NetWeave Pro delivers a unified platform for affiliate onboarding,
            team management, product commerce, and real-time commission payouts
            powered by Stripe and Firebase notifications.
          </p>
          <div className="flex flex-wrap gap-4">
            {ctas.map((cta) => (
              <Link
                key={cta.href}
                href={cta.href}
                className="rounded-lg bg-brand-500 px-5 py-3 font-semibold shadow-card transition hover:bg-brand-400"
              >
                {cta.label}
              </Link>
            ))}
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-card backdrop-blur"
            >
              <h2 className="text-xl font-semibold">{feature.title}</h2>
              <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
            </article>
          ))}
        </section>

        <footer className="rounded-2xl border border-white/10 bg-slate-900/70 p-8">
          <h2 className="text-2xl font-semibold">Enterprise-grade architecture</h2>
          <p className="mt-3 max-w-3xl text-sm text-slate-300">
            Built with Next.js, React Native, Express, MongoDB, Stripe, and Firebase,
            NetWeave Pro powers cross-platform applications on iOS, Android, and web,
            keeping your affiliates connected and rewarded in real time.
          </p>
        </footer>
      </section>
    </main>
  );
}
