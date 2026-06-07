import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { useEffect } from "react";
import { LayoutDashboard, Package, Tags, Boxes, ShoppingCart, CreditCard, Users, MessageSquare, ArrowLeft, LogOut } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const navItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/brands", label: "Brands", icon: Tags },
  { to: "/admin/inventory", label: "Inventory", icon: Boxes },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/reviews", label: "Reviews", icon: MessageSquare },
];

function AdminLayout() {
  const navigate = useNavigate();
  const user = useApp((s) => s.currentUser);
  const logout = useApp((s) => s.logout);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!user) navigate({ to: "/login" });
    else if (user.role !== "ADMIN") navigate({ to: "/" });
  }, [user, navigate]);
  if (!user || user.role !== "ADMIN") return null;

  return (
    <div className="min-h-screen grid lg:grid-cols-[260px_1fr]">
      <aside className="border-r border-border bg-surface flex flex-col">
        <div className="p-6 border-b border-border">
          <Link to="/" className="font-display text-lg font-bold flex items-center gap-2">
            <div className="size-10 rounded-xl bg-background border border-border p-1.5">
              <img
                src="/logo.png"
                alt="HaloMobile"
                className="w-full h-full object-contain"
              />
            </div>
            Nova<span className="gradient-text">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((n) => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-background"}`}>
                <n.icon className="size-4" /> {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-background"><ArrowLeft className="size-4" /> Back to store</Link>
          <button onClick={() => { logout(); navigate({ to: "/" }); }} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-background"><LogOut className="size-4" /> Sign out</button>
        </div>
      </aside>
      <div className="bg-background"><Outlet /></div>
    </div>
  );
}
