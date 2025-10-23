"use client";

import Card from "@/components/ui/card";
import NetworkTree from "@/components/dashboard/network-tree";
import Button from "@/components/ui/button";
import { sampleTeam } from "@/lib/sample-data";

export default function TeamPage() {
  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Team network</h1>
          <p className="mt-2 text-sm text-slate-400">
            Visualize your affiliate hierarchy, activity trends, and key leadership nodes.
          </p>
        </div>
        <Button variant="secondary">Export Tree</Button>
      </header>

      <Card className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold">Downline visualization</h2>
          <p className="text-xs text-slate-400">
            Pinch or scroll to zoom, drag to explore, and click an affiliate to inspect details.
          </p>
        </div>
        <div className="h-[520px] overflow-hidden rounded-2xl border border-white/5 bg-black/40">
          <NetworkTree data={sampleTeam.networkTree} />
        </div>
      </Card>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Leadership spotlight</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {sampleTeam.leaders.map((leader) => (
            <div key={leader.id} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-sm font-semibold">{leader.name}</p>
              <p className="text-xs text-slate-400">Level {leader.level}</p>
              <p className="mt-3 text-xs uppercase tracking-wide text-brand-300">
                {leader.performance}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
