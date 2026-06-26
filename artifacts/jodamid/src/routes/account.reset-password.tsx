import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Input } from "./account.login";
import { api } from "@/services/api";
import { toast } from "sonner";

export const Route = createFileRoute("/account/reset-password")({
  component: ResetPage,
});

function ResetPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError("Enter a valid email"); return; }
    setError("");
    await api.resetPassword(email);
    setSent(true);
    toast.success("If that email is registered, a reset link is on its way.");
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl bg-card p-8 shadow-sm ring-1 ring-border/60">
          <h1 className="font-display text-3xl font-bold">Reset Password</h1>
          <p className="mt-1 text-sm text-muted-foreground">Enter your email and we'll send you a reset link.</p>
          {sent ? (
            <div className="mt-6 rounded-xl bg-primary/10 p-4 text-sm text-primary">Check your inbox at <strong>{email}</strong>.</div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <Input label="Email" type="email" value={email} onChange={setEmail} error={error} />
              <button type="submit" className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground hover:bg-accent">Send Reset Link</button>
            </form>
          )}
          <Link to="/account/login" className="mt-6 block text-center text-sm font-medium text-primary hover:underline">← Back to login</Link>
        </div>
      </div>
    </SiteLayout>
  );
}
