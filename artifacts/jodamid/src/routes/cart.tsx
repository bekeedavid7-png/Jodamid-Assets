import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/services/api";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, subtotal, setQty, remove } = useCart();

  if (items.length === 0) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-secondary text-primary"><ShoppingBag className="h-10 w-10" /></div>
          <h1 className="mt-6 font-display text-3xl font-bold">Your cart is empty</h1>
          <p className="mt-2 text-muted-foreground">Looks like you haven't added anything yet. Let's change that.</p>
          <Link to="/catalog" className="mt-8 inline-block rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-accent">Start Shopping</Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Your Cart</h1>
        <p className="mt-1 text-muted-foreground">{items.length} item{items.length === 1 ? "" : "s"}</p>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {items.map(item => (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="grid grid-cols-[80px_1fr] gap-4 rounded-2xl bg-card p-4 ring-1 ring-border/60 sm:grid-cols-[100px_1fr_auto]">
                <img src={item.image} alt={item.name} className="aspect-square w-full rounded-lg object-cover sm:w-[100px]" />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold leading-tight">{item.name}</h3>
                  <div className="mt-1 text-xs text-muted-foreground">Size: {item.size} · Color: {item.color}</div>
                  <div className="mt-2 font-display text-lg font-bold text-primary">{formatNaira(item.price)}</div>
                  <div className="mt-3 flex items-center gap-3 sm:hidden">
                    <Stepper qty={item.quantity} onChange={q => setQty(item.productId, item.size, item.color, q)} />
                    <button onClick={() => remove(item.productId, item.size, item.color)} className="ml-auto rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
                <div className="col-span-2 hidden items-center gap-3 sm:col-span-1 sm:flex sm:flex-col sm:items-end">
                  <Stepper qty={item.quantity} onChange={q => setQty(item.productId, item.size, item.color, q)} />
                  <button onClick={() => remove(item.productId, item.size, item.color)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl bg-card p-6 shadow-sm ring-1 ring-border/60 md:sticky md:top-24">
            <h2 className="font-display text-xl font-semibold">Order Summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">{formatNaira(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery fee</span><span className="text-muted-foreground">Calculated at checkout</span></div>
              <div className="my-3 border-t border-border" />
              <div className="flex justify-between text-base"><span className="font-semibold">Total</span><span className="font-display text-xl font-bold text-primary">{formatNaira(subtotal)}</span></div>
            </div>
            <Link to="/checkout" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground hover:bg-accent">Proceed to Checkout</Link>
            <Link to="/catalog" className="mt-3 block text-center text-sm font-medium text-primary hover:underline">← Continue Shopping</Link>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}

function Stepper({ qty, onChange }: { qty: number; onChange: (n: number) => void }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background">
      <button onClick={() => onChange(Math.max(1, qty - 1))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary"><Minus className="h-3.5 w-3.5" /></button>
      <span className="w-8 text-center text-sm font-semibold">{qty}</span>
      <button onClick={() => onChange(qty + 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary"><Plus className="h-3.5 w-3.5" /></button>
    </div>
  );
}
