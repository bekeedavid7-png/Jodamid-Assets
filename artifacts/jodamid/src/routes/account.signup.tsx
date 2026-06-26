import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Input } from "./account.login";
import { api } from "@/services/api";
import { toast } from "sonner";

export const Route = createFileRoute("/account/signup")({
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.fullName.trim()) er.fullName = "Required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email";
    if (!/^\+?\d{10,15}$/.test(form.phone.replace(/\s/g, ""))) er.phone = "Enter a valid phone";
    if (form.password.length < 6) er.password = "At least 6 characters";
    if (form.password !== form.confirm) er.confirm = "Passwords don't match";
    setErrors(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    try {
      const result = await api.register(form);
      const token = result?.token ?? "demo";
      localStorage.setItem("jodamid_token", token);
      toast.success("Welcome to JODAMID!");
      navigate({ to: "/account/orders" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl bg-card p-8 shadow-sm ring-1 ring-border/60">
          <h1 className="font-display text-3xl font-bold">Create Your Account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join the JODAMID family</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <Input label="Full Name" value={form.fullName} onChange={v => setForm({ ...form, fullName: v })} error={errors.fullName} />
            <Input label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} error={errors.email} />
            <Input label="Phone" value={form.phone} onChange={v => setForm({ ...form, phone: v })} error={errors.phone} />
            <Input label="Password" type="password" value={form.password} onChange={v => setForm({ ...form, password: v })} error={errors.password} />
            <Input label="Confirm Password" type="password" value={form.confirm} onChange={v => setForm({ ...form, confirm: v })} error={errors.confirm} />
            <button type="submit" disabled={loading}
              className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground hover:bg-accent disabled:opacity-60">
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">Already have an account? <Link to="/account/login" className="font-semibold text-primary hover:underline">Login</Link></p>
        </div>
      </div>
    </SiteLayout>
  );
}
