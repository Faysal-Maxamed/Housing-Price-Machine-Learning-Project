import { env } from "../config/env.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSubmitter(body: unknown): {
  errors: string[];
  value?: { name: string; email: string };
} {
  if (typeof body !== "object" || body === null) {
    return { errors: ["Request body must be a JSON object."] };
  }
  const source = body as Record<string, unknown>;
  const errors: string[] = [];

  const name = typeof source.name === "string" ? source.name.trim() : "";
  const email = typeof source.email === "string" ? source.email.trim().toLowerCase() : "";

  if (name.length < 2) {
    errors.push("name is required (at least 2 characters).");
  }
  if (!email) {
    errors.push("email is required.");
  } else if (!EMAIL_PATTERN.test(email) && email !== "admin") {
    errors.push("email must look like a valid address.");
  }
  if (email === env.adminEmail) {
    errors.push("That email belongs to the admin account. Use a different email.");
  }

  if (errors.length > 0) return { errors };
  return { errors: [], value: { name, email } };
}
