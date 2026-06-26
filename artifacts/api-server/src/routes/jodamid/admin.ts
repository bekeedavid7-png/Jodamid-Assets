import { Router, type Request, type Response } from "express";
import { pool } from "@workspace/db";

const router = Router();

// POST /api/admin/products
router.post("/products", async (req: Request, res: Response) => {
  try {
    const { name, description, price, category, stock } = req.body as Record<string, string>;
    if (!name || !price) return res.status(400).json({ message: "name and price required" });
    const result = await pool.query(
      `INSERT INTO jodamid_products (name, description, price, category, stock)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, description ?? "", parseFloat(price), category ?? "Dresses", parseInt(stock ?? "0")]
    );
    res.status(201).json({ product: result.rows[0] });
  } catch (err) {
    console.error("[admin/products/create]", err);
    res.status(500).json({ message: "Failed to create product" });
  }
});

// PATCH /api/admin/orders/:id/status
router.patch("/orders/:id/status", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body as { status: string };
    const valid = ["pending", "processing", "shipped", "delivered", "cancelled"];
    if (!valid.includes(status)) return res.status(400).json({ message: "Invalid status" });
    const result = await pool.query(
      "UPDATE jodamid_orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING id, status",
      [status, id]
    );
    if (!result.rows[0]) return res.status(404).json({ message: "Order not found" });
    res.json({ order: result.rows[0] });
  } catch (err) {
    console.error("[admin/orders/update-status]", err);
    res.status(500).json({ message: "Failed to update order status" });
  }
});

export default router;
