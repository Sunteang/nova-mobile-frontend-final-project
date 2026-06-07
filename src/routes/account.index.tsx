import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatDate } from "@/lib/store";
import { useState } from "react";

export const Route = createFileRoute("/account/")({
  component: ProfilePage,
});

function ProfilePage() {
  const user = useApp((s) => s.currentUser)!;
  const updateProfile = useApp((s) => s.updateProfile);
  const [name, setName] = useState(user.full_name);
  const [email, setEmail] = useState(user.email);
  const [saved, setSaved] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ full_name: name, email });
    setSaved(true); setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-surface border border-border">
        <div className="flex items-center gap-4">
          <div className="size-16 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-2xl font-display font-bold text-primary-foreground">
            {user.full_name.charAt(0)}
          </div>
          <div>
            <div className="font-display font-semibold text-lg">{user.full_name}</div>
            <div className="text-sm text-muted-foreground">{user.email}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Member since {formatDate(user.created_at)} · {user.role}</div>
          </div>
        </div>
      </div>

      <form onSubmit={submit} className="p-6 rounded-2xl bg-surface border border-border space-y-4">
        <h2 className="font-display font-semibold">Profile information</h2>
        <label className="block">
          <span className="text-xs text-muted-foreground">Full name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" />
        </label>
        <label className="block">
          <span className="text-xs text-muted-foreground">Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" />
        </label>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">Save changes</button>
          {saved && <span className="text-sm text-success">Saved!</span>}
        </div>
      </form>
    </div>
  );
}
