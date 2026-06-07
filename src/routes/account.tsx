import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { useEffect } from "react";
import { User, Package, CreditCard, Star, LogOut } from "lucide-react";

export const Route = createFileRoute("/account")({
  component: AccountLayout,
});

function AccountLayout() {
  const navigate = useNavigate();
  const user = useApp((s) => s.currentUser);
  const logout = useApp((s) => s.logout);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => { if (!user) navigate({ to: "/login" }); }, [user, navigate]);
  if (!user) return null;

  const nav = [
    { to: "/account", label: "Profile", icon: User, exact: true },
    { to: "/account/orders", label: "Orders", icon: Package },
    { to: "/account/payments", label: "Payments", icon: CreditCard },
    { to: "/account/reviews", label: "My reviews", icon: Star },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-display font-bold mb-8">My account</h1>
      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        <aside className="space-y-1">
          {nav.map((n) => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-surface"}`}>
                <n.icon className="size-4" /> {n.label}
              </Link>
            );
          })}
          <button onClick={() => { logout(); navigate({ to: "/" }); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-surface mt-4">
            <LogOut className="size-4" /> Sign out
          </button>
        </aside>
        <div><Outlet /></div>
      </div>
    </div>
  );
}
