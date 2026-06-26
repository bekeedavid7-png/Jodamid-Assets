import { Router, type IRouter } from "express";
import { HealthCheckResponse } from "@workspace/api-zod";
import authRouter from "./jodamid/auth";
import ordersRouter from "./jodamid/orders";
import adminRouter from "./jodamid/admin";

const router: IRouter = Router();

// Health check
router.get("/healthz", (_req, res) => {
  const data = HealthCheckResponse.parse({ status: "ok" });
  res.json(data);
});

// JODAMID routes
router.use("/auth", authRouter);
router.use("/orders", ordersRouter);
router.use("/admin", adminRouter);

export default router;
