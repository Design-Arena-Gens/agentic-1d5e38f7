import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { sampleProducts } from "@/lib/sample-data";

export default function ProductsPage() {
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Product catalog</h1>
          <p className="mt-2 text-sm text-slate-400">
            Manage digital and physical offers, pricing, and commission structures.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost">Import</Button>
          <Button>Add Product</Button>
        </div>
      </header>

      <Card className="space-y-4">
        <div className="grid grid-cols-12 text-xs uppercase tracking-wide text-slate-400">
          <span className="col-span-4 px-4">Product</span>
          <span className="col-span-2 px-4">Type</span>
          <span className="col-span-2 px-4">Price</span>
          <span className="col-span-2 px-4">Commission</span>
          <span className="col-span-2 px-4 text-right">Inventory</span>
        </div>
        <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
          {sampleProducts.map((product) => (
            <div key={product.id} className="grid grid-cols-12 items-center px-4 py-5 text-sm">
              <div className="col-span-4 space-y-1">
                <p className="font-semibold">{product.name}</p>
                <p className="text-xs text-slate-400">SKU: {product.id}</p>
              </div>
              <div className="col-span-2 font-medium">{product.type}</div>
              <div className="col-span-2 font-semibold">{formatCurrency(product.price)}</div>
              <div className="col-span-2 font-medium">{product.commissionRate}%</div>
              <div className="col-span-2 text-right text-sm text-slate-300">
                {product.inventory === null ? (
                  <span className="rounded-full bg-brand-500/20 px-3 py-1 text-xs text-brand-200">
                    Unlimited
                  </span>
                ) : (
                  product.inventory.toLocaleString()
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
