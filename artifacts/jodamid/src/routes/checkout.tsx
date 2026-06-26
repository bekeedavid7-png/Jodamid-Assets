import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { useCart } from "@/context/CartContext";
import { api, formatNaira, waLink } from "@/services/api";
import { NIGERIAN_STATES, deliveryFeeFor } from "@/data/mock";
import { toast } from "sonner";
import { Check } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", address: "", state: "", city: "" });
  const [pickup, setPickup] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const fee = useMemo(() => pickup ? 0 : deliveryFeeFor(form.state), [pickup, form.state]);
  const total = subtotal + fee;

  if (items.length === 0) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold">Your cart is empty</h1>
          <Link to="/catalog" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Browse Collection</Link>
        </div>
      </SiteLayout>
    );
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Required";
    if (!/^\+?\d{10,15}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid phone";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!pickup) {
      if (!form.address.trim()) e.address = "Required";
      if (!form.state) e.state = "Select a state";
      if (!form.city.trim()) e.city = "Required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = async () => {
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setLoading(true);
    try {
      await api.createOrder({ ...form, items, total });
      toast.success("Order placed! Paystack checkout would launch here in production.");
      clear();
      navigate({ to: "/account/orders" });
    } catch {
      toast.error("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = () => {
    const lines = [
      "Hi JODAMID! I'd like to place this order:",
      ...items.map(i => `• ${i.name} (${i.size}, ${i.color}) × ${i.quantity} — ${formatNaira(i.price * i.quantity)}`),
      `Subtotal: ${formatNaira(subtotal)}`,
      `Delivery: ${formatNaira(fee)}`,
      `Total: ${formatNaira(total)}`,
      form.fullName && `Name: ${form.fullName}`,
      form.phone && `Phone: ${form.phone}`,
    ].filter(Boolean).join("\n");
    return waLink(lines);
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <ol className="mb-8 flex items-center gap-3 text-sm">
          <Step n={1} label="Cart" done />
          <Bar />
          <Step n={2} label="Delivery" active />
          <Bar />
          <Step n={3} label="Payment" />
        </ol>

        <div className="grid gap-8 md:grid-cols-[1fr_400px]">
          <div className="space-y-6 rounded-2xl bg-card p-6 ring-1 ring-border/60">
            <h2 className="font-display text-2xl font-bold">Delivery Information</h2>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-secondary/60 p-3 text-sm">
              <input type="checkbox" checked={pickup} onChange={e => setPickup(e.target.checked)} className="accent-primary" />
              <span>I'd like to pick up instead</span>
            </label>

            {pickup && (
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm">
                <p className="font-medium text-primary">Pickup Address</p>
                <p className="mt-1 text-muted-foreground">12 Awolowo Road, Ikoyi, Lagos. Mon–Sat, 9am–6pm.</p>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" value={form.fullName} onChange={v => setForm({ ...form, fullName: v })} error={errors.fullName} placeholder="Adaeze Okeke" className="sm:col-span-2" />
              <Field label="Phone Number" value={form.phone} onChange={v => setForm({ ...form, phone: v })} error={errors.phone} placeholder="+234 800 000 0000" />
              <Field label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} error={errors.email} placeholder="you@example.com" />

              {!pickup && (
                <>
                  <Field label="Delivery Address" value={form.address} onChange={v => setForm({ ...form, address: v })} error={errors.address} placeholder="12 Awolowo Road" className="sm:col-span-2" />
                  <div>
                    <label className="mb-1 block text-sm font-medium">State</label>
                    <select value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} className={`w-full rounded-lg border bg-background p-3 text-sm outline-none focus:ring-2 ${errors.state ? "border-destructive ring-destructive/30" : "border-input focus:ring-primary/30"}`}>
                      <option value="">Select state</option>
                      {NIGERIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.state && <div className="mt-1 text-xs text-destructive">{errors.state}</div>}
                  </div>
                  <Field label="City / LGA" value={form.city} onChange={v => setForm({ ...form, city: v })} error={errors.city} placeholder="Ikoyi" />
                </>
              )}
            </div>
          </div>

          <aside className="h-fit rounded-2xl bg-card p-6 ring-1 ring-border/60 md:sticky md:top-24">
            <h2 className="font-display text-xl font-semibold">Your Order</h2>
            <div className="mt-4 space-y-3">
              {items.map(i => (
                <div key={`${i.productId}-${i.size}-${i.color}`} className="flex gap-3 text-sm">
                  <img src={i.image} alt={i.name} className="h-14 w-14 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{i.name}</div>
                    <div className="text-xs text-muted-foreground">{i.size} · {i.color} · ×{i.quantity}</div>
                  </div>
                  <div className="font-semibold">{formatNaira(i.price * i.quantity)}</div>
                </div>
              ))}
            </div>
            <div className="my-4 border-t border-border" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatNaira(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{pickup ? "Pickup" : formatNaira(fee)}</span></div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><span>Total</span><span className="font-display text-xl text-primary">{formatNaira(total)}</span></div>
            </div>
            <button onClick={handlePay} disabled={loading}
              className="mt-5 w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground hover:bg-accent disabled:opacity-60">
              {loading ? "Placing order…" : "Pay with Paystack"}
            </button>
            <a href={whatsappMessage()} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center text-sm font-medium text-[color:var(--whatsapp)] hover:underline">Order via WhatsApp instead</a>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}

function Step({ n, label, done, active }: { n: number; label: string; done?: boolean; active?: boolean }) {
  return (
    <li className="flex items-center gap-2">
      <span className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${done ? "bg-primary text-primary-foreground" : active ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"}`}>
        {done ? <Check className="h-4 w-4" /> : n}
      </span>
      <span className={`font-medium ${active || done ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
    </li>
  );
}

function Bar() {
  return <div className="h-px flex-1 bg-border" />;
}

function Field({ label, value, onChange, error, type = "text", placeholder, className = "" }: {
  label: string; value: string; onChange: (v: string) => void;
  error?: string; type?: string; placeholder?: string; className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className={`w-full rounded-lg border bg-background p-3 text-sm outline-none focus:ring-2 ${error ? "border-destructive ring-destructive/30" : "border-input focus:ring-primary/30"}`} />
      {error && <div className="mt-1 text-xs text-destructive">{error}</div>}
    </div>
  );
}
