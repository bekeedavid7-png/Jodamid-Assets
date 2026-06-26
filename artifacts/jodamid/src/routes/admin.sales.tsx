import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/data/mock";
import { formatNaira } from "@/services/api";

export const Route = createFileRoute("/admin/sales")({
  component: AdminSales,
});

function AdminSales() {
  const top = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 6);
  const max = Math.max(...top.map(p => p.reviews));
  const cards = [
    { label: "Today", value: formatNaira(42000), sub: "3 orders" },
    { label: "This Week", value: formatNaira(312500), sub: "18 orders" },
    { label: "This Month", value: formatNaira(1240000), sub: "74 orders" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Sales Report</h1>
        <p className="text-sm text-muted-foreground">Track performance at a glance.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map(c => (
          <div key={c.label} className="rounded-2xl bg-card p-6 ring-1 ring-border/60">
            <div className="text-sm text-muted-foreground">{c.label}</div>
            <div className="mt-2 font-display text-3xl font-bold text-primary">{c.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{c.sub}</div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/60">
        <h2 className="font-display text-lg font-semibold">Best-Selling Products</h2>
        <div className="mt-5 space-y-4">
          {top.map(p => (
            <div key={p.id} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{p.name}</span>
                <span className="text-muted-foreground">{p.reviews} sales</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-gradient-royal" style={{ width: `${(p.reviews / max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
