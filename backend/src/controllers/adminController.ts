import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { listPredictions, listUsers, statsPredictions } from "../store/predictionStore.js";

export function adminLogin(req: Request, res: Response): void {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (!email || !password || email !== env.adminEmail || password !== env.adminPassword) {
    res.status(401).json({ ok: false, errors: ["Incorrect admin email or password."] });
    return;
  }

  const token = jwt.sign(
    { role: "admin", email: env.adminEmail, name: env.adminName },
    env.jwtSecret,
    { expiresIn: "12h" },
  );
  res.json({
    ok: true,
    token,
    expiresIn: "12h",
    profile: {
      name: env.adminName,
      email: env.adminEmail,
      role: "admin",
    },
  });
}

export function adminProfile(_req: Request, res: Response): void {
  res.json({
    ok: true,
    profile: {
      name: env.adminName,
      email: env.adminEmail,
      role: "admin",
      note: "This admin account is built into the server. There is no public registration for admins.",
    },
  });
}

export async function listHistory(req: Request, res: Response): Promise<void> {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  const ocean =
    typeof req.query.ocean === "string" && req.query.ocean !== "ALL"
      ? req.query.ocean
      : "";

  const { items, total } = await listPredictions({ page, limit, ocean, search });

  res.json({
    ok: true,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit) || 1,
    items,
  });
}

export async function getStats(_req: Request, res: Response): Promise<void> {
  const stats = await statsPredictions();
  res.json({ ok: true, ...stats });
}

export async function getUsers(_req: Request, res: Response): Promise<void> {
  const users = await listUsers();
  res.json({ ok: true, users });
}
