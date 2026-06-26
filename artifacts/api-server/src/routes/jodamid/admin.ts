import { Router, type Request, type Response, type NextFunction } from "express";
import { pool } from "@workspace/db";
import jwt from "jsonwebtoken";

const router = Router();

// ── Auth middleware (admin-only) ────────────────────────────────────────────
function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const auth = req.headers.authorization;
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) {
    res.status(401).json({ message: "Authorization token required" });
    return;
  }
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    res.status(500).json({ message: "Server misconfiguration" });
    return;
  }
  try {
    const payload = jwt.verify(token, secret) as { userId: string; role: string };
    if (payload.role !== "admin") {
      res.status(403).json({ message: "Admin access required" });
      return;
    }
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

router.use(requireAdmin);

// POST /api/admin/products
router.post("/products", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description, price, category, stock } = req.body as Record<string, string>;
    if (!name || !price) {
      res.status(400).json({ message: "name and price required" });
      return;
    }
    const result = await pool.query(
      `INSERT INTO jodamid_products (name, description, price, category, stock)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, description ?? "", parseFloat(price), category ?? "Dresses", parseInt(stock ?? "0")]
    );
    res.status(201).json({ product: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/orders/:id/status
router.patch("/orders/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { status } = req.body as { status: string };
    const valid = ["pending", "processing", "shipped", "delivered", "cancelled"];
    if (!valid.includes(status)) {
      res.status(400).json({ message: "Invalid status" });
      return;
    }
    const result = await pool.query(
      "UPDATE jodamid_orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING id, status",
      [status, id]
    );
    if (!result.rows[0]) {
      res.status(404).json({ message: "Order not found" });
      return;
    }
    res.json({ order: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

export default router;
