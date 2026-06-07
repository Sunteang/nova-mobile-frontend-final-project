import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatDate } from "@/lib/store";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsers,
});

function AdminUsers() {
  const users = useApp((s) => s.users);
  const setUserActive = useApp((s) => s.setUserActive);
  const orders = useApp((s) => s.orders);

  return (
    <div className="p-8 space-y-6">
      <header>
        <h1 className="text-3xl font-display font-bold">Users</h1>
        <p className="text-muted-foreground text-sm mt-1">{users.length} accounts</p>
      </header>
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr><th className="p-3">User</th><th className="p-3">Role</th><th className="p-3">Orders</th><th className="p-3">Joined</th><th className="p-3 w-32">Status</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-border">
                <td className="p-3">
                  <div className="font-medium">{u.full_name}</div>
                  <div className="text-xs text-muted-foreground">{u.email}</div>
                </td>
                <td className="p-3"><span className={`px-2 py-0.5 rounded text-xs font-semibold ${u.role === "ADMIN" ? "bg-accent/15 text-accent" : "bg-secondary"}`}>{u.role}</span></td>
                <td className="p-3">{orders.filter((o) => o.user_id === u.id).length}</td>
                <td className="p-3 text-muted-foreground">{formatDate(u.created_at)}</td>
                <td className="p-3">
                  <button onClick={() => setUserActive(u.id, !u.is_active)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${u.is_active ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}>
                    {u.is_active ? "Active" : "Disabled"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
