import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/mock";
import { z } from "zod";

const searchSchema = z.object({ q: z.string().optional().default("") });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const query = q.toLowerCase().trim();
  const results = query
    ? products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      )
    : [];

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Search Results</h1>
        {query ? (
          <p className="mt-2 text-muted-foreground">
            <span className="font-semibold text-foreground">{results.length}</span> result{results.length === 1 ? "" : "s"} for "<span className="text-primary">{q}</span>"
          </p>
        ) : (
          <p className="mt-2 text-muted-foreground">Type a query in the search bar above to find pieces.</p>
        )}

        {query && results.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <div className="text-5xl">🔍</div>
            <h2 className="mt-4 font-display text-xl font-semibold">No results found</h2>
            <p className="mt-2 text-sm text-muted-foreground">We couldn't find anything matching "{q}". Try a different search or browse the full collection.</p>
            <Link to="/catalog" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-accent">Browse Catalog</Link>
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-4">
            {results.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
