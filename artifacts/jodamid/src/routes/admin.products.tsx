import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products as seedProducts } from "@/data/mock";
import { formatNaira, api } from "@/services/api";
import type { Product } from "@/types";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({
  component: AdminProducts,
});

function AdminProducts() {
  const [list, setList] = useState<Product[]>(seedProducts);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "Dresses", stock: "" });

  const remove = (id: string) => setList(list.filter(p => p.id !== id));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) return toast.error("Name and price required");
    await api.adminCreateProduct(form);
    const newP: Product = {
      id: String(Date.now()),
      name: form.name,
      description: form.description,
      price: Number(form.price),
      category: form.category as Product["category"],
      stock: Number(form.stock || 0),
      image: seedProducts[0].image, images: [seedProducts[0].image],
      rating: 0, reviews: 0, sizes: ["S", "M", "L"], colors: [{ name: "Royal Purple", hex: "#6A0DAD" }],
    };
    setList([newP, ...list]);
    toast.success("Product added");
    setOpen(false);
    setForm({ name: "", description: "", price: "", category: "Dresses", stock: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">Products</h1>
          <p className="text-sm text-muted-foreground">{list.length} products in your catalog</p>
        </div>
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-accent">
          <Plus className="h-4 w-4" /> Add New Product
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-border/60">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-4"><img src={p.image} alt="" className="h-12 w-12 rounded-lg object-cover" /></td>
                <td className="p-4 font-medium">{p.name}</td>
                <td className="p-4 text-muted-foreground">{p.category}</td>
                <td className="p-4 font-display font-bold text-primary">{formatNaira(p.price)}</td>
                <td className="p-4">{p.stock === 0 ? <span className="text-destructive">Out</span> : p.stock}</td>
                <td className="p-4 text-right">
                  <div className="inline-flex gap-1">
                    <button className="rounded-full p-2 hover:bg-secondary" aria-label="Edit"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => remove(p.id)} className="rounded-full p-2 text-destructive hover:bg-destructive/10" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-background p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Add Product</h2>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-secondary"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={submit} className="space-y-4">
              {[
                { key: "name", label: "Name", placeholder: "Elegant Floral Dress" },
                { key: "description", label: "Description", placeholder: "Product description..." },
                { key: "price", label: "Price (₦)", placeholder: "15000" },
                { key: "stock", label: "Stock", placeholder: "10" },
              ].map(f => (
                <div key={f.key}>
                  <label className="mb-1 block text-sm font-medium">{f.label}</label>
                  <input value={(form as Record<string, string>)[f.key]} onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} placeholder={f.placeholder} className="w-full rounded-lg border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
              ))}
              <div>
                <label className="mb-1 block text-sm font-medium">Category</label>
                <select value={form.category} onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))} className="w-full rounded-lg border border-input bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/30">
                  <option>Dresses</option>
                  <option>Skirts</option>
                  <option>Tops</option>
                </select>
              </div>
              <button type="submit" className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-accent">Add Product</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
