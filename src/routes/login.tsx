import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — NovaMobile" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const login = useApp((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = login(email, password);
    if (!r.ok) setError(r.error ?? "Login failed.");
    else navigate({ to: "/account" });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="p-8 rounded-2xl bg-surface border border-border">
        <h1 className="text-2xl font-display font-bold">Welcome back</h1>
        <p className="text-sm text-muted-foreground mt-1">Sign in to continue shopping.</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-xs text-muted-foreground">Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" />
          </label>
          <label className="block">
            <span className="text-xs text-muted-foreground">Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" />
          </label>
          {error && <div className="text-sm text-destructive">{error}</div>}
          <button className="w-full py-2.5 rounded-md bg-primary text-primary-foreground font-medium">Sign in</button>
        </form>

        <p className="mt-4 text-sm text-muted-foreground text-center">
          No account? <Link to="/register" className="text-primary hover:underline">Create one</Link>
        </p>

        <div className="mt-6 p-3 rounded-lg bg-background/60 border border-dashed border-border text-xs space-y-1">
          <div className="font-semibold text-foreground">Demo accounts</div>
          <div>Customer: <code>customer@demo.com</code> / <code>demo123</code></div>
          <div>Admin: <code>admin@demo.com</code> / <code>demo123</code></div>
        </div>
      </div>
    </div>
  );
}
