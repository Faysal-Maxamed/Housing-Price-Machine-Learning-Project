import { NextResponse } from "next/server";

const FLASK_URL = process.env.FLASK_INTERNAL_URL ?? "http://127.0.0.1:9003";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = await fetch(`${FLASK_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      { error: "Machine API is not reachable on port 9003. Start it with npm start from the project root." },
      { status: 502 },
    );
  }
}
