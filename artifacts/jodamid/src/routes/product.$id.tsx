import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { products, reviews } from "@/data/mock";
import { formatNaira, waLink } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { Star, Truck, ShoppingBag, Minus, Plus } from "lucide-react";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = products.find(p => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Product not found</h1>
        <Link to="/catalog" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">Browse the collection</Link>
      </div>
    </SiteLayout>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [qty, setQty] = useState(1);

  const stockLabel = product.stock === 0 ? "Out of Stock" : product.stock < 5 ? `Only ${product.stock} left!` : "In Stock";
  const stockClass = product.stock === 0 ? "text-destructive" : product.stock < 5 ? "text-[color:var(--gold)]" : "text-[color:var(--whatsapp)]";

  const handleAdd = () => {
    if (!size) return toast.error("Please select a size");
    if (!color) return toast.error("Please select a color");
    if (product.stock === 0) return toast.error("This item is out of stock");
    add({ productId: product.id, name: product.name, price: product.price, image: product.image, size, color, quantity: qty });
    toast.success(`Added ${product.name} to your cart`);
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <nav className="mb-6 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link>
          {" / "}
          <Link to="/catalog" className="hover:text-primary">Shop</Link>
          {" / "}
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-2xl bg-muted shadow-sm">
              <img src={product.images[activeImg]} alt={product.name} className="aspect-[3/4] w-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="mt-3 flex gap-3">
                {product.images.map((img: string, i: number) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={`h-20 w-20 overflow-hidden rounded-lg ring-2 transition ${activeImg === i ? "ring-primary" : "ring-transparent hover:ring-border"}`}>
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <div className="text-xs uppercase tracking-widest text-accent font-medium">{product.category}</div>
              <h1 className="mt-1 font-display text-3xl font-bold">{product.name}</h1>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex">
                  {Array.from({ length: Math.round(product.rating) }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[color:var(--gold)] text-[color:var(--gold)]" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                <span className={`text-xs font-semibold ${stockClass}`}>{stockLabel}</span>
              </div>
              <div className="mt-3 font-display text-3xl font-bold text-primary">{formatNaira(product.price)}</div>
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold">Size {size && <span className="ml-2 font-normal text-muted-foreground">— {size}</span>}</div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s: string) => (
                  <button key={s} onClick={() => setSize(s)}
                    className={`min-w-[3rem] rounded-lg border px-4 py-2 text-sm font-medium transition ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold">Color {color && <span className="ml-2 font-normal text-muted-foreground">— {color}</span>}</div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c: { name: string; hex: string }) => (
                  <button key={c.name} onClick={() => setColor(c.name)} title={c.name} aria-label={c.name}
                    className={`h-10 w-10 rounded-full border-2 transition ${color === c.name ? "border-primary ring-2 ring-primary/30" : "border-border"}`}
                    style={{ backgroundColor: c.hex }} />
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm font-semibold">Quantity</div>
              <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-10 w-10 place-items-center rounded-full hover:bg-secondary"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-secondary"><Plus className="h-4 w-4" /></button>
              </div>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <button onClick={handleAdd} disabled={product.stock === 0}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-accent disabled:opacity-50">
                <ShoppingBag className="h-4 w-4" /> Add to Cart
              </button>
              <a href={waLink(`Hi JODAMID! I'd like to order: ${product.name} — ${formatNaira(product.price)}`)} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--whatsapp)] px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90">
                Order via WhatsApp
              </a>
            </div>

            <div className="mt-2 rounded-xl bg-secondary/60 p-4">
              <div className="mb-1 flex items-center gap-2 text-sm font-semibold"><Truck className="h-4 w-4 text-primary" /> Delivery Information</div>
              <p className="text-xs text-muted-foreground">Ships within 1–3 business days. Nationwide delivery across Nigeria. Free shipping on orders over ₦50,000.</p>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="mb-2 font-display text-lg font-semibold">Description</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
            </div>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl font-bold">Customer Reviews</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map(r => (
              <div key={r.id} className="rounded-2xl bg-card p-5 ring-1 ring-border/60">
                <div className="flex items-center gap-2">
                  <div className="flex">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-[color:var(--gold)] text-[color:var(--gold)]" />)}</div>
                  <span className="text-sm font-semibold">{r.customer}</span>
                  {r.date && <span className="ml-auto text-xs text-muted-foreground">{r.date}</span>}
                </div>
                <p className="mt-2 text-sm text-foreground/85">{r.quote}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
