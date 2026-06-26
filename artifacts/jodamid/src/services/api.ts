// API calls to the JODAMID backend. Falls back gracefully if backend is unavailable.
const BASE = "/api";

async function safeFetch(url: string, init?: RequestInit) {
  try {
    const res = await fetch(url, init);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.warn("[api] request failed (backend may be offline):", url, e);
    return null;
  }
}

export const api = {
  login: (email: string, password: string) =>
    safeFetch(`${BASE}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) }),
  register: (data: Record<string, unknown>) =>
    safeFetch(`${BASE}/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }),
  resetPassword: (email: string) =>
    safeFetch(`${BASE}/auth/reset-password`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }),
  createOrder: (order: Record<string, unknown>) =>
    safeFetch(`${BASE}/orders`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(order) }),
  adminCreateProduct: (p: Record<string, unknown>) =>
    safeFetch(`${BASE}/admin/products`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) }),
  adminUpdateOrderStatus: (id: string, status: string) =>
    safeFetch(`${BASE}/admin/orders/${id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }),
};

export const WHATSAPP_NUMBER = "2348000000000";

export function waLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatNaira(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}
