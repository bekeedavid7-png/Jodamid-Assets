import { createFileRoute } from "@tanstack/react-router";
import { products, mockOrders } from "@/data/mock";
import { formatNaira } from "@/services/api";
import { TrendingUp, ShoppingCart, Package, Users } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const totalRevenue = mockOrders.reduce((s, o) => s + o.total, 0);
  const stats = [
    { label: "Total Revenue", value: formatNaira(totalRevenue), icon: TrendingUp, color: "text-primary" },
    { label: "Total Orders", value: mockOrders.length.toString(), icon: ShoppingCart, color: "text-accent" },
    { label: "Total Products", value: products.length.toString(), icon: Package, color: "text-[color:var(--gold)]" },
    { label: "Total Customers", value: "247", icon: Users, color: "text-[color:var(--whatsapp)]" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Welcome back. Here's how JODAMID is doing today.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(s => (
          <div key={s.label} className="rounded-2xl bg-card p-5 ring-1 ring-border/60">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <s.icon className={`h-5 w-5 ${s.color}`} />
            </div>
            <div className="mt-2 font-display text-2xl font-bold">{s.value}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-card p-5 ring-1 ring-border/60">
          <h2 className="font-display text-lg font-semibold">Recent Orders</h2>
          <div className="mt-4 space-y-3">
            {mockOrders.map(o => (
              <div key={o.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                <div>
                  <div className="font-semibold">{o.id}</div>
                  <div className="text-xs text-muted-foreground">{new Date(o.date).toLocaleDateString()}</div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-primary">{formatNaira(o.total)}</div>
                  <div className="text-xs capitalize text-muted-foreground">{o.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-card p-5 ring-1 ring-border/60">
          <h2 className="font-display text-lg font-semibold">Top Products</h2>
          <div className="mt-4 space-y-3">
            {[...products].sort((a, b) => b.reviews - a.reviews).slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center gap-3">
                <img src={p.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.reviews} reviews</div>
                </div>
                <div className="font-display font-bold text-primary">{formatNaira(p.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
