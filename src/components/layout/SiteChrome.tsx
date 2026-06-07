import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { ShoppingCart, User as UserIcon, LogOut, LayoutDashboard, Search, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const cart = useApp((s) => s.cart);
  const user = useApp((s) => s.currentUser);
  const logout = useApp((s) => s.logout);
  const cartCount = cart.reduce((s, c) => s + c.quantity, 0);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  if (pathname.startsWith("/admin")) return null;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/products", search: { q: q || undefined } as never });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 backdrop-blur-xl bg-background/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-3 font-display text-lg font-bold">
          <img src="/logo.png" alt="NovaMobile" className="size-8 object-contain" />

          <span>
            Nova<span className="gradient-text">Mobile</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <Link
            to="/"
            className="hover:text-foreground"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-foreground" }}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            Shop
          </Link>
          <Link
            to="/products"
            search={{ preorder: "1" } as never}
            className="hover:text-foreground"
          >
            Preorder
          </Link>
        </nav>
        <form onSubmit={submitSearch} className="hidden md:flex flex-1 max-w-sm relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search phones, brands..."
            className="w-full bg-surface border border-border rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/60"
          />
        </form>
        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/cart"
            className="relative inline-flex items-center justify-center size-10 rounded-lg hover:bg-surface transition"
          >
            <ShoppingCart className="size-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full px-1.5 py-0.5">
                {cartCount}
              </span>
            )}
          </Link>
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link
                  to="/admin"
                  className="hidden sm:inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg bg-surface hover:bg-secondary transition"
                >
                  <LayoutDashboard className="size-4" /> Admin
                </Link>
              )}
              <Link
                to="/account"
                className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg hover:bg-surface transition"
              >
                <UserIcon className="size-4" />{" "}
                <span className="hidden sm:inline">{user.full_name.split(" ")[0]}</span>
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate({ to: "/" });
                }}
                className="hidden sm:inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg hover:bg-surface transition"
              >
                <LogOut className="size-4" />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-sm px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
            >
              Sign in
            </Link>
          )}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-3">
          <form onSubmit={submitSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search..."
              className="w-full bg-surface border border-border rounded-lg pl-10 pr-3 py-2 text-sm"
            />
          </form>
          <Link to="/" onClick={() => setOpen(false)} className="block py-2">
            Home
          </Link>
          <Link to="/products" onClick={() => setOpen(false)} className="block py-2">
            Shop
          </Link>
          <Link to="/account" onClick={() => setOpen(false)} className="block py-2">
            Account
          </Link>
          {user?.role === "ADMIN" && (
            <Link to="/admin" onClick={() => setOpen(false)} className="block py-2">
              Admin
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="font-display text-lg font-bold mb-3">Nova<span className="gradient-text">Mobile</span></div>
          <p className="text-muted-foreground">The trusted marketplace for flagship smartphones, preorders and certified accessories.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Shop</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/products">All phones</Link></li>
            <li><Link to="/products" search={{ preorder: "1" } as never}>Preorders</Link></li>
            <li><Link to="/products" search={{ brand: "1" } as never}>Apple</Link></li>
            <li><Link to="/products" search={{ brand: "2" } as never}>Samsung</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Account</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/login">Sign in</Link></li>
            <li><Link to="/register">Create account</Link></li>
            <li><Link to="/account">My account</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>support@novamobile.com</li>
            <li>+1 (555) 000-1234</li>
            <li>24/7 customer care</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} NovaMobile. All rights reserved.</div>
    </footer>
  );
}
