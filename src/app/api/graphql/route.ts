// app/api/graphql/route.ts
import { NextResponse } from "next/server";

const BACKEND = process.env.GRAPHQL_ENDPOINT ?? "http://localhost:8000/graphql/";

export async function POST(req: Request) {
  // forward body (GraphQL query/mutation) to backend with Authorization header from cookie
  const cookieHeader = req.headers.get("cookie") ?? "";
  const tokenMatch = cookieHeader.match(/access_token=([^;]+)/);
  const accessToken = tokenMatch ? decodeURIComponent(tokenMatch[1]) : null;

  const body = await req.text();

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (accessToken) headers["Authorization"] = `JWT ${accessToken}`;

  // forward request
  const r = await fetch(BACKEND, {
    method: "POST",
    headers,
    body,
    credentials: "include",
  });

  const text = await r.text();
  return NextResponse.json(JSON.parse(text), { status: r.status });
}
