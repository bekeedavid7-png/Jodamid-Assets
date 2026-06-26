import { Router, type Request, type Response, type NextFunction } from "express";
import { pool } from "@workspace/db";

const router = Router();

// POST /api/orders
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { fullName, email, phone, address, state, city, items, total } = req.body as Record<string, unknown>;
    const shippingAddress = JSON.stringify({ fullName, email, phone, address, state, city });
    const result = await pool.query(
      `INSERT INTO jodamid_orders (shipping_address, total, status, payment_status)
       VALUES ($1, $2, 'pending', 'unpaid')
       RETURNING id, status, total, created_at`,
      [shippingAddress, total ?? 0]
    );
    const order = result.rows[0];
    if (Array.isArray(items)) {
      for (const item of items as Array<Record<string, unknown>>) {
        await pool.query(
          `INSERT INTO jodamid_order_items (order_id, product_id, name, price, size, color, quantity, image)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [order.id, item.productId, item.name, item.price, item.size, item.color, item.quantity, item.image]
        );
      }
    }
    res.status(201).json({ order });
  } catch (err) {
    next(err);
  }
});

export default router;
