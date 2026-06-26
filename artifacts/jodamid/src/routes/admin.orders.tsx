import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { mockOrders } from "@/data/mock";
import { formatNaira, api } from "@/services/api";
import type { Order } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/orders")({
  component: AdminOrders,
});

const STATUSES: Order["status"][] = ["pending", "processing", "shipped", "delivered", "cancelled"];

const STATUS_BG: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-800 border-yellow-200",
  processing: "bg-blue-50 text-blue-800 border-blue-200",
  shipped: "bg-purple-50 text-purple-800 border-purple-200",
  delivered: "bg-green-50 text-green-800 border-green-200",
  cancelled: "bg-red-50 text-red-800 border-red-200",
};

function AdminOrders() {
  const [list, setList] = useState<Order[]>(mockOrders);

  const update = async (id: string, status: Order["status"]) => {
    await api.adminUpdateOrderStatus(id, status);
    setList(list.map(o => o.id === id ? { ...o, status } : o));
    toast.success(`${id} → ${status}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Orders</h1>
        <p className="text-sm text-muted-foreground">{list.length} orders</p>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-border/60">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Date</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map(o => (
              <tr key={o.id} className="border-t border-border">
                <td className="p-4 font-medium">{o.id}</td>
                <td className="p-4">Guest customer</td>
                <td className="p-4 text-muted-foreground">{new Date(o.date).toLocaleDateString()}</td>
                <td className="p-4">{o.itemsCount}</td>
                <td className="p-4 font-display font-bold text-primary">{formatNaira(o.total)}</td>
                <td className="p-4">
                  <select value={o.status} onChange={e => update(o.id, e.target.value as Order["status"])} className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${STATUS_BG[o.status]}`}>
                    {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
