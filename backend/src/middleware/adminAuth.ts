import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

type AdminToken = {
  role: "admin";
};

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ ok: false, errors: ["Admin login required."] });
    return;
  }

  try {
    const decoded = jwt.verify(header.slice(7), env.jwtSecret) as AdminToken;
    if (decoded.role !== "admin") {
      res.status(403).json({ ok: false, errors: ["Forbidden."] });
      return;
    }
    next();
  } catch {
    res.status(401).json({ ok: false, errors: ["Invalid or expired admin token."] });
  }
}
