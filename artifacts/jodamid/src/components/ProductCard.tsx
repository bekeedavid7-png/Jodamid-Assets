import { Link } from "@tanstack/react-router";
import { Star, ShoppingBag, Heart } from "lucide-react";
import type { Product } from "@/types";
import { formatNaira } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [wished, setWished] = useState(false);

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock === 0) { toast.error("This piece is currently out of stock"); return; }
    add({ productId: product.id, name: product.name, price: product.price, image: product.image, size: product.sizes[Math.floor(product.sizes.length / 2)], color: product.colors[0].name, quantity: 1 });
    toast.success(`${product.name} added to cart ✨`);
  };

  const toggleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    setWished(w => !w);
    toast(wished ? "Removed from wishlist" : "Saved to wishlist 💜");
  };

  return (
    <Link to="/product/$id" params={{ id: product.id }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-glass ring-1 ring-border/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-royal">

      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img src={product.image} alt={product.name} loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="glass rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">New</span>
          )}
          {product.bestSeller && !product.isNew && (
            <span className="rounded-full bg-[color:var(--gold)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground">Best Seller</span>
          )}
          {product.stock === 0 && (
            <span className="rounded-full bg-destructive px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-destructive-foreground">Sold Out</span>
          )}
          {product.stock > 0 && product.stock <= 3 && (
            <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">Only {product.stock} left</span>
          )}
        </div>

        {/* Wishlist button */}
        <button onClick={toggleWish}
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full glass text-white transition-all hover:scale-110 active:scale-95">
          <Heart className={`h-4 w-4 transition-colors ${wished ? "fill-red-400 text-red-400" : ""}`} />
        </button>

        {/* Quick add — slides up on hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button onClick={quickAdd} disabled={product.stock === 0}
            className="flex w-full items-center justify-center gap-2 rounded-full glass-card py-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground disabled:opacity-50">
            <ShoppingBag className="h-3.5 w-3.5" /> Quick Add to Bag
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="text-[10px] uppercase tracking-widest text-accent font-medium">{product.category}</div>
        <h3 className="font-display text-base font-semibold leading-snug text-foreground line-clamp-1">{product.name}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3 w-3 fill-[color:var(--gold)] text-[color:var(--gold)]" />
          <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviews})</span>
        </div>

        <div className="flex items-center gap-1 mt-0.5">
          {product.colors.slice(0, 4).map(c => (
            <span key={c.name} title={c.name}
              className="h-3.5 w-3.5 rounded-full border border-border/60 ring-1 ring-transparent hover:ring-primary transition-all"
              style={{ backgroundColor: c.hex }} />
          ))}
          {product.colors.length > 4 && <span className="text-[10px] text-muted-foreground">+{product.colors.length - 4}</span>}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="font-display text-xl font-bold text-primary">{formatNaira(product.price)}</span>
          <button onClick={quickAdd} disabled={product.stock === 0}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-all hover:bg-accent hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed md:hidden">
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </Link>
  );
}
