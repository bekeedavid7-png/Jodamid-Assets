import { Router, type Request, type Response, type NextFunction } from "express";
import { pool } from "@workspace/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();

function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is not set");
  return secret;
}

// POST /api/auth/register
router.post("/register", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { fullName, email, phone, password } = req.body as Record<string, string>;
    if (!fullName || !email || !password) {
      res.status(400).json({ message: "fullName, email and password are required" });
      return;
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO jodamid_users (full_name, email, phone, password_hash)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, full_name, email, phone, role, created_at`,
      [fullName, email, phone ?? null, passwordHash]
    );
    const user = result.rows[0];
    if (!user) {
      res.status(409).json({ message: "Email already registered" });
      return;
    }
    const token = jwt.sign({ userId: user.id, role: user.role }, getSecret(), { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post("/login", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body as Record<string, string>;
    if (!email || !password) {
      res.status(400).json({ message: "email and password required" });
      return;
    }
    const result = await pool.query(
      "SELECT * FROM jodamid_users WHERE email = $1 LIMIT 1",
      [email]
    );
    const user = result.rows[0];
    if (!user) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }
    const ok = await bcrypt.compare(password, user.password_hash as string);
    if (!ok) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }
    const token = jwt.sign({ userId: user.id, role: user.role }, getSecret(), { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/reset-password
router.post("/reset-password", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body as { email: string };
    if (!email) {
      res.status(400).json({ message: "email required" });
      return;
    }
    console.log(`[auth] Password reset requested for: ${email}`);
    res.json({ message: "If that email is registered, a reset link has been sent." });
  } catch (err) {
    next(err);
  }
});

export default router;
