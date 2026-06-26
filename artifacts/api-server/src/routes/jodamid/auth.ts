import { Router, type Request, type Response } from "express";
import { pool } from "@workspace/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET ?? "jodamid-dev-secret";

// POST /api/auth/register
router.post("/register", async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password } = req.body as Record<string, string>;
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "fullName, email and password are required" });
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
    if (!user) return res.status(409).json({ message: "Email already registered" });
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role } });
  } catch (err) {
    console.error("[auth/register]", err);
    res.status(500).json({ message: "Registration failed" });
  }
});

// POST /api/auth/login
router.post("/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as Record<string, string>;
    if (!email || !password) return res.status(400).json({ message: "email and password required" });
    const result = await pool.query(
      "SELECT * FROM jodamid_users WHERE email = $1 LIMIT 1",
      [email]
    );
    const user = result.rows[0];
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.password_hash as string);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role } });
  } catch (err) {
    console.error("[auth/login]", err);
    res.status(500).json({ message: "Login failed" });
  }
});

// POST /api/auth/reset-password
router.post("/reset-password", async (req: Request, res: Response) => {
  try {
    const { email } = req.body as { email: string };
    if (!email) return res.status(400).json({ message: "email required" });
    console.log(`[auth] Password reset requested for: ${email}`);
    res.json({ message: "If that email is registered, a reset link has been sent." });
  } catch (err) {
    console.error("[auth/reset-password]", err);
    res.status(500).json({ message: "Failed" });
  }
});

export default router;
