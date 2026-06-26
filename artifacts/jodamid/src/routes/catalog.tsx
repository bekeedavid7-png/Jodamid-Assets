import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/mock";
import { SlidersHorizontal, X } from "lucide-react";

type Sort = "newest" | "low" | "high" | "popular";

export const Route = createFileRoute("/catalog")({
  component: Catalog,
});

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const ALL_COLORS = [
  { name: "Royal Purple", hex: "#6A0DAD" },
  { name: "Blush Pink", hex: "#F4C2C2" },
  { name: "Ivory", hex: "#FFFFF0" },
  { name: "Emerald", hex: "#2E8B57" },
  { name: "Black", hex: "#1A1A1A" },
];

function Catalog() {
  const [category, setCategory] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      (category === "All" || p.category === category) &&
      p.price <= maxPrice &&
      (sizes.length === 0 || sizes.some(s => p.sizes.includes(s))) &&
      (colors.length === 0 || colors.some(c => p.colors.some(pc => pc.name === c)))
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "popular") list = [...list].sort((a, b) => b.reviews - a.reviews);
    else list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }, [category, maxPrice, sizes, colors, sort]);

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    set(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);

  const FilterPanel = (
    <div className="space-y-6 p-1">
      <div>
        <h4 className="mb-3 font-display text-base font-semibold">Category</h4>
        <div className="space-y-2">
          {["All", "Dresses", "Skirts", "Tops"].map(c => (
            <label key={c} className="flex cursor-pointer items-center gap-2 text-sm">
              <input type="radio" name="cat" checked={category === c} onChange={() => setCategory(c)} className="accent-primary" />
              {c}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-display text-base font-semibold">Price</h4>
        <input type="range" min={0} max={50000} step={500} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-primary" />
        <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>₦0</span><span className="font-semibold text-primary">Up to ₦{maxPrice.toLocaleString()}</span></div>
      </div>
      <div>
        <h4 className="mb-3 font-display text-base font-semibold">Size</h4>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map(s => (
            <button key={s} type="button" onClick={() => toggle(sizes, setSizes, s)} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${sizes.includes(s) ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>{s}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-3 font-display text-base font-semibold">Color</h4>
        <div className="flex flex-wrap gap-2">
          {ALL_COLORS.map(c => (
            <button key={c.name} type="button" onClick={() => toggle(colors, setColors, c.name)} title={c.name} aria-label={c.name} className={`relative h-8 w-8 rounded-full border-2 transition ${colors.includes(c.name) ? "border-primary ring-2 ring-primary/30" : "border-border"}`} style={{ backgroundColor: c.hex }} />
          ))}
        </div>
      </div>
      <button onClick={() => { setCategory("All"); setMaxPrice(50000); setSizes([]); setColors([]); }} className="text-xs font-medium text-primary hover:underline">Reset filters</button>
    </div>
  );

  return (
    <SiteLayout>
      <div className="border-b border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <h1 className="font-display text-4xl font-bold md:text-5xl">The Collection</h1>
          <p className="mt-2 text-muted-foreground">Discover pieces crafted for the queen in you.</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[260px_1fr] md:px-6">
        <aside className="hidden md:block">
          <div className="sticky top-24 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-border/60">
            {FilterPanel}
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-muted-foreground">Showing <span className="font-semibold text-foreground">{filtered.length}</span> products</div>
            <div className="flex items-center gap-2">
              <button onClick={() => setFiltersOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-input bg-card px-4 py-2 text-sm font-medium md:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>
              <select value={sort} onChange={e => setSort(e.target.value as Sort)} className="rounded-full border border-input bg-card px-4 py-2 text-sm">
                <option value="newest">Newest</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <p className="text-muted-foreground">No products match your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setFiltersOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-auto rounded-t-3xl bg-background p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Filters</h3>
              <button onClick={() => setFiltersOpen(false)} className="rounded-full p-2 hover:bg-secondary"><X className="h-5 w-5" /></button>
            </div>
            {FilterPanel}
            <button onClick={() => setFiltersOpen(false)} className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground">Show {filtered.length} products</button>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
