import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { useState } from "react";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — NovaMobile" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const register = useApp((s) => s.register);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = register(name, email, password);
    if (!r.ok) setError(r.error ?? "Registration failed.");
    else navigate({ to: "/account" });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="p-8 rounded-2xl bg-surface border border-border">
        <h1 className="text-2xl font-display font-bold">Create your account</h1>
        <p className="text-sm text-muted-foreground mt-1">Start shopping in seconds.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <Input label="Full name" value={name} onChange={setName} />
          <Input label="Email" type="email" value={email} onChange={setEmail} />
          <Input label="Password" type="password" value={password} onChange={setPassword} />
          {error && <div className="text-sm text-destructive">{error}</div>}
          <button className="w-full py-2.5 rounded-md bg-primary text-primary-foreground font-medium">Create account</button>
        </form>
        <p className="mt-4 text-sm text-muted-foreground text-center">
          Already have one? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required
        className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" />
    </label>
  );
}
