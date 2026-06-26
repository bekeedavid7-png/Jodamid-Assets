import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { mockOrders } from "@/data/mock";
import { formatNaira } from "@/services/api";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/account/orders")({
  component: OrdersPage,
});

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

function OrdersPage() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("jodamid_token");
    if (!token) navigate({ to: "/account/login" });
    else setAuthChecked(true);
  }, [navigate]);

  if (!authChecked) return null;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
        <AccountTabs active="orders" />
        <h1 className="mt-6 font-display text-3xl font-bold md:text-4xl">Your Orders</h1>
        <p className="mt-1 text-muted-foreground">Track every piece on its way to you.</p>

        <div className="mt-8 space-y-3">
          {mockOrders.map(o => (
            <div key={o.id} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border/60">
              <button onClick={() => setExpanded(expanded === o.id ? null : o.id)} className="grid w-full grid-cols-2 items-center gap-3 p-5 text-left sm:grid-cols-5">
                <div className="font-display font-semibold">{o.id}</div>
                <div className="text-sm text-muted-foreground">{new Date(o.date).toLocaleDateString("en-NG", { dateStyle: "medium" })}</div>
                <div className="text-sm">{o.itemsCount} item{o.itemsCount === 1 ? "" : "s"}</div>
                <div className="font-display font-bold text-primary">{formatNaira(o.total)}</div>
                <div className="flex items-center justify-end gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_COLORS[o.status]}`}>{o.status}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${expanded === o.id ? "rotate-180" : ""}`} />
                </div>
              </button>
              {expanded === o.id && (
                <div className="border-t border-border bg-secondary/40 p-5 text-sm text-muted-foreground">
                  Order details, tracking number and individual line items would appear here once connected to the backend.
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => { localStorage.removeItem("jodamid_token"); navigate({ to: "/" }); }}
          className="mt-8 text-sm font-medium text-muted-foreground hover:text-destructive"
        >Sign out</button>
      </div>
    </SiteLayout>
  );
}

export function AccountTabs({ active }: { active: "orders" | "addresses" }) {
  return (
    <div className="flex gap-2 border-b border-border">
      <Link to="/account/orders" className={`px-4 py-3 text-sm font-medium ${active === "orders" ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:text-foreground"}`}>Orders</Link>
      <Link to="/account/addresses" className={`px-4 py-3 text-sm font-medium ${active === "addresses" ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:text-foreground"}`}>Addresses</Link>
    </div>
  );
}
