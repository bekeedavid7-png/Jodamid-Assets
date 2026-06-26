import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Home } from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/sales", label: "Sales Report", icon: BarChart3 },
];

function AdminLayout() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  return (
    <div className="flex min-h-screen bg-secondary/30">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card md:flex">
        <div className="p-5"><Logo size={32} /></div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map(n => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:bg-secondary"}`}>
                <n.icon className="h-4 w-4" /> {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-3">
          <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary"><Home className="h-4 w-4" /> Back to store</Link>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-border bg-card px-5 py-3 md:hidden">
          <Logo size={28} />
          <span className="ml-auto text-xs text-muted-foreground">Admin</span>
        </header>
        <nav className="flex gap-1 overflow-x-auto border-b border-border bg-card px-3 py-2 md:hidden">
          {nav.map(n => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            return <Link key={n.to} to={n.to} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${active ? "bg-primary text-primary-foreground" : "text-foreground/80"}`}>{n.label}</Link>;
          })}
        </nav>
        <main className="flex-1 p-5 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
