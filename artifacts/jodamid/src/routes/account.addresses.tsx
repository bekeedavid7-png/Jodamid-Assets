import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { AccountTabs } from "./account.orders";
import { MapPin, Plus, Trash2 } from "lucide-react";
import type { Address } from "@/types";

export const Route = createFileRoute("/account/addresses")({
  component: AddressesPage,
});

const DEMO_ADDRESSES: Address[] = [
  { id: "a1", fullName: "Adaeze Okeke", phone: "+234 803 555 1001", address: "12 Awolowo Road", city: "Ikoyi", state: "Lagos", isDefault: true },
];

function AddressesPage() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>(DEMO_ADDRESSES);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ fullName: "", phone: "", address: "", city: "", state: "" });

  useEffect(() => {
    const token = localStorage.getItem("jodamid_token");
    if (!token) navigate({ to: "/account/login" });
    else setAuthChecked(true);
  }, [navigate]);

  if (!authChecked) return null;

  const addAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.address) return;
    setAddresses(prev => [...prev, { ...form, id: String(Date.now()) }]);
    setForm({ fullName: "", phone: "", address: "", city: "", state: "" });
    setShowForm(false);
  };

  const removeAddress = (id: string) => setAddresses(prev => prev.filter(a => a.id !== id));

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
        <AccountTabs active="addresses" />
        <div className="mt-6 flex items-end justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold md:text-4xl">Saved Addresses</h1>
            <p className="mt-1 text-muted-foreground">Manage your delivery addresses.</p>
          </div>
          <button onClick={() => setShowForm(s => !s)} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-accent">
            <Plus className="h-4 w-4" /> Add Address
          </button>
        </div>

        {showForm && (
          <form onSubmit={addAddress} className="mt-6 rounded-2xl bg-card p-6 ring-1 ring-border/60 space-y-4">
            <h2 className="font-display text-lg font-semibold">New Address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { key: "fullName", label: "Full Name", placeholder: "Adaeze Okeke" },
                { key: "phone", label: "Phone", placeholder: "+234 803 ..." },
                { key: "address", label: "Street Address", placeholder: "12 Awolowo Road", span: true },
                { key: "city", label: "City / LGA", placeholder: "Ikoyi" },
                { key: "state", label: "State", placeholder: "Lagos" },
              ].map(f => (
                <div key={f.key} className={f.span ? "sm:col-span-2" : ""}>
                  <label className="mb-1 block text-sm font-medium">{f.label}</label>
                  <input value={(form as Record<string, string>)[f.key]} onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} placeholder={f.placeholder} className="w-full rounded-lg border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-accent">Save Address</button>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-full border border-input px-6 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary">Cancel</button>
            </div>
          </form>
        )}

        <div className="mt-6 space-y-3">
          {addresses.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-muted-foreground">
              <MapPin className="mx-auto h-8 w-8 mb-2 opacity-40" />
              <p>No saved addresses yet.</p>
            </div>
          )}
          {addresses.map(a => (
            <div key={a.id} className="flex items-start justify-between rounded-2xl bg-card p-5 ring-1 ring-border/60">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-primary shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{a.fullName}</span>
                    {a.isDefault && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Default</span>}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{a.address}, {a.city}, {a.state}</div>
                  {a.phone && <div className="mt-0.5 text-xs text-muted-foreground">{a.phone}</div>}
                </div>
              </div>
              <button onClick={() => removeAddress(a.id)} className="rounded-full p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
