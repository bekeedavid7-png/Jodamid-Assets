import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { products, reviews } from "@/data/mock";
import { waLink } from "@/services/api";
import { Truck, ShieldCheck, RefreshCw, Sparkles, Star, Instagram, ArrowRight, Crown } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Home,
});

const categories = [
  { name: "Dresses", emoji: "👗", desc: "Floor-length & midi", bg: "from-purple-500/20 to-pink-400/20" },
  { name: "Skirts", emoji: "✨", desc: "Mini, midi & maxi", bg: "from-pink-400/20 to-rose-300/20" },
  { name: "Tops", emoji: "💜", desc: "Blouses & crop tops", bg: "from-violet-400/20 to-purple-300/20" },
  { name: "New Arrivals", emoji: "🆕", desc: "Just dropped", bg: "from-amber-300/20 to-yellow-200/20" },
];

const features = [
  { icon: Truck, title: "Nationwide Delivery", desc: "Fast, reliable shipping across all 36 Nigerian states." },
  { icon: ShieldCheck, title: "Quality Guaranteed", desc: "Every piece hand-selected for fabric quality and finish." },
  { icon: RefreshCw, title: "Easy Returns", desc: "7-day returns for size issues, no questions asked." },
  { icon: Sparkles, title: "WhatsApp Ordering", desc: "Order directly via WhatsApp for a personal experience." },
];

const heroImgs = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1594938298603-c8148c4bbed0?auto=format&fit=crop&w=100&q=80",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=100&q=80",
];

function Home() {
  const bestSellers = products.filter(p => p.bestSeller).slice(0, 4);
  const display = bestSellers.length >= 4 ? bestSellers : products.slice(0, 4);

  return (
    <SiteLayout>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-hero-mesh text-primary-foreground">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-float" />
        <div className="absolute top-40 right-10 h-60 w-60 rounded-full bg-[color:var(--gold)]/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-28">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-[color:var(--gold)]" /> New Collection — June 2026
            </span>

            <h1 className="font-display text-5xl font-bold leading-[1.02] md:text-7xl">
              Wear Your<br />
              <span className="italic text-[color:var(--gold)] drop-shadow-sm">Confidence</span>
            </h1>

            <p className="max-w-md text-lg text-white/80 leading-relaxed">
              Royal, feminine, unapologetically Nigerian. Curated pieces designed to honour every curve, every shade, every story.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/catalog"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-primary shadow-lg transition-all hover:bg-[color:var(--gold)] hover:text-foreground hover:scale-105 active:scale-95">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={waLink("Hi JODAMID! I'd like to place an order.")} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20 hover:scale-105">
                Order via WhatsApp
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 pt-1">
              <div className="flex -space-x-3">
                {heroImgs.map((src, i) => (
                  <div key={i} className="h-9 w-9 rounded-full border-2 border-white overflow-hidden">
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm text-white/80">
                <span className="font-bold text-white">2,400+</span> happy queens
              </div>
            </div>
          </div>

          {/* Hero image grid */}
          <div className="hidden md:grid grid-cols-2 gap-3">
            {products.slice(0, 4).map((p, i) => (
              <div key={p.id} className={`overflow-hidden rounded-2xl ${i === 0 ? "col-span-2" : ""}`} style={{ aspectRatio: i === 0 ? "16/9" : "3/4" }}>
                <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Shop by Category</h2>
          <p className="mt-2 text-muted-foreground">Curated pieces for every occasion</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map(cat => (
            <Link key={cat.name} to="/catalog"
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.bg} p-6 text-center transition-all hover:scale-[1.03] hover:shadow-glass`}>
              <div className="text-4xl">{cat.emoji}</div>
              <div className="mt-3 font-display text-base font-semibold">{cat.name}</div>
              <div className="mt-1 text-xs text-muted-foreground">{cat.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Best Sellers</h2>
            <p className="mt-1 text-muted-foreground">Our most loved pieces</p>
          </div>
          <Link to="/catalog" className="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline md:flex">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {display.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Link to="/catalog" className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="border-y border-border/60 bg-secondary/40 py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {features.map(f => (
              <div key={f.title} className="text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold">{f.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">What Our Queens Say</h2>
          <div className="mt-2 flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-[color:var(--gold)] text-[color:var(--gold)]" />
            ))}
            <span className="ml-2 text-sm font-semibold">4.9 from 500+ reviews</span>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map(r => (
            <div key={r.id} className="rounded-2xl bg-card p-5 ring-1 ring-border/60">
              <div className="flex">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">"{r.quote}"</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/20 grid place-items-center text-primary font-bold text-sm font-display">
                  {r.customer[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-primary">{r.customer}</div>
                  {r.date && <div className="text-xs text-muted-foreground">{r.date}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-hero-mesh px-6 py-14 text-center text-primary-foreground shadow-royal md:px-12 md:py-20">
          <div className="absolute top-0 left-0 h-64 w-64 rounded-full bg-white/10 blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[color:var(--gold)]/15 blur-3xl translate-x-1/3 translate-y-1/3" />
          <div className="relative">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-full glass mb-4 mx-auto">
              <Crown className="h-7 w-7 text-[color:var(--gold)]" />
            </div>
            <h2 className="font-display text-3xl font-bold md:text-5xl">New Arrivals Every Week</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">Be the first to wear what's next. Follow us for previews, behind-the-scenes and exclusive discounts.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary shadow-lg transition-all hover:bg-[color:var(--gold)] hover:scale-105">
                <Instagram className="h-4 w-4" /> Follow @jodamid
              </a>
              <a href={waLink("Hi! I want to know about new arrivals at JODAMID.")} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-bold text-white border border-white/30 transition-all hover:bg-white/20 hover:scale-105">
                Join WhatsApp VIP
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
