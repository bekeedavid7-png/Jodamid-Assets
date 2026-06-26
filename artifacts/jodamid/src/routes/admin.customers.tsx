import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/customers")({
  component: AdminCustomers,
});

const customers = [
  { name: "Adaeze Okeke", email: "adaeze@example.com", phone: "+234 803 555 1001", orders: 4, joined: "2025-11-12" },
  { name: "Funmi Alabi", email: "funmi@example.com", phone: "+234 803 555 1002", orders: 7, joined: "2025-08-04" },
  { name: "Chioma Eze", email: "chioma@example.com", phone: "+234 803 555 1003", orders: 2, joined: "2026-02-20" },
  { name: "Halima Bello", email: "halima@example.com", phone: "+234 803 555 1004", orders: 9, joined: "2025-05-30" },
];

function AdminCustomers() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Customers</h1>
        <p className="text-sm text-muted-foreground">{customers.length} customers</p>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-border/60">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Phone</th><th className="p-4">Orders</th><th className="p-4">Joined</th></tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.email} className="border-t border-border">
                <td className="p-4 font-medium">{c.name}</td>
                <td className="p-4 text-muted-foreground">{c.email}</td>
                <td className="p-4 text-muted-foreground">{c.phone}</td>
                <td className="p-4 font-semibold">{c.orders}</td>
                <td className="p-4 text-muted-foreground">{new Date(c.joined).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
