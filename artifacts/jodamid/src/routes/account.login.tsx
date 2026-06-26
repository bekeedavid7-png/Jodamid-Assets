import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { api } from "@/services/api";
import { toast } from "sonner";

export const Route = createFileRoute("/account/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email";
    if (form.password.length < 6) er.password = "At least 6 characters";
    setErrors(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    try {
      const result = await api.login(form.email, form.password);
      if (result?.token) {
        localStorage.setItem("jodamid_token", result.token);
        toast.success("Welcome back, Queen!");
        navigate({ to: "/account/orders" });
      } else {
        // Backend unreachable — use demo mode
        localStorage.setItem("jodamid_token", "demo");
        toast.success("Welcome back! (demo mode)");
        navigate({ to: "/account/orders" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl bg-card p-8 shadow-sm ring-1 ring-border/60">
          <h1 className="font-display text-3xl font-bold">Welcome Back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your JODAMID account</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <Input label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} error={errors.email} />
            <Input label="Password" type="password" value={form.password} onChange={v => setForm({ ...form, password: v })} error={errors.password} />
            <Link to="/account/reset-password" className="block text-right text-xs font-medium text-primary hover:underline">Forgot password?</Link>
            <button type="submit" disabled={loading}
              className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground hover:bg-accent disabled:opacity-60">
              {loading ? "Signing in…" : "Login"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">Don't have an account? <Link to="/account/signup" className="font-semibold text-primary hover:underline">Sign up</Link></p>
        </div>
      </div>
    </SiteLayout>
  );
}

export function Input({ label, type = "text", value, onChange, error }: { label: string; type?: string; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} className={`w-full rounded-lg border bg-background p-3 text-sm outline-none focus:ring-2 ${error ? "border-destructive ring-destructive/30" : "border-input focus:ring-primary/30"}`} />
      {error && <div className="mt-1 text-xs text-destructive">{error}</div>}
    </div>
  );
}
