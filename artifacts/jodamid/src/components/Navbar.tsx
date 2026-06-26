import { Link, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingBag, User, Menu, X, Crown } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "@/context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/catalog", label: "Shop All" },
  { to: "/catalog", label: "Dresses" },
  { to: "/catalog", label: "Skirts" },
  { to: "/catalog", label: "Tops" },
];

export function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) { navigate({ to: "/search", search: { q: q.trim() } }); setOpen(false); }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/20">
      <div className="bg-white/80 backdrop-blur-xl saturate-150 border-b border-border/40">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
          <Link to="/" className="shrink-0"><Logo /></Link>

          {/* Search — desktop */}
          <form onSubmit={submitSearch} className="hidden flex-1 md:block">
            <div className="relative mx-auto max-w-lg">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={e => setQ(e.target.value)}
                placeholder="Search dresses, skirts, tops..."
                className="w-full rounded-full border border-input bg-secondary/60 px-10 py-2.5 text-sm outline-none ring-primary/30 transition focus:ring-2 focus:bg-white" />
            </div>
          </form>

          {/* Nav links — desktop */}
          <nav className="hidden items-center gap-5 lg:flex">
            {links.slice(1).map(l => (
              <Link key={l.label} to={l.to}
                className="text-sm font-medium text-foreground/70 transition-colors hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Link to="/account/login"
              className="hidden rounded-full p-2.5 text-foreground/70 transition-colors hover:bg-secondary hover:text-primary md:inline-flex">
              <User className="h-5 w-5" />
            </Link>
            <Link to="/cart" className="relative rounded-full p-2.5 text-foreground/70 transition-colors hover:bg-secondary hover:text-primary">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground animate-bounce">
                  {count}
                </span>
              )}
            </Link>
            <button onClick={() => setOpen(true)}
              className="rounded-full p-2.5 text-foreground/70 transition-colors hover:bg-secondary md:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <form onSubmit={submitSearch} className="border-t border-border/30 px-4 py-2 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search..."
              className="w-full rounded-full border border-input bg-secondary/60 px-10 py-2 text-sm outline-none" />
          </div>
        </form>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute right-0 top-0 h-full w-72 glass-card shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-border/40 p-5">
              <Logo size={32} />
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-secondary"><X className="h-5 w-5" /></button>
            </div>
            <nav className="flex flex-col gap-1 p-4 flex-1">
              {links.map(l => (
                <Link key={l.label} to={l.to} onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium hover:bg-secondary hover:text-primary transition-colors">
                  {l.label}
                </Link>
              ))}
              <Link to="/account/login" onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium hover:bg-secondary hover:text-primary transition-colors">
                My Account
              </Link>
            </nav>
            <div className="border-t border-border/40 p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Crown className="h-3.5 w-3.5 text-primary" />
                <span>Wear Your Crown</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
