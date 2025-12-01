// lib/auth.ts (server-side)
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";
import { UserPayload } from "@/types";

const BACKEND = process.env.GRAPHQL_ENDPOINT ?? "http://localhost:8000/graphql/";
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";

async function verify(token: string): Promise<UserPayload> {
  const secret = new TextEncoder().encode(JWT_SECRET);
  const { payload } = await jwtVerify(token, secret);
  return payload as unknown as UserPayload;
}

export const requireAuth = async (allowedRoles: UserPayload["role"][]) => {
  const cookieStore = await cookies();

  const access = cookieStore.get("access_token")?.value;
  const refresh = cookieStore.get("refresh_token")?.value;


  if (access) {

    try {
      const user = await verify(access);
      if (!allowedRoles.includes(user.role)) redirect("/"); // insufficient role
      return user;
    } catch {
      // invalid/expired — will try refresh below
    }
  }

  if (!refresh) {
    redirect("/login");
  }

  // Try to refresh directly with backend (server-side)
  try {
    const resp = await fetch(BACKEND, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `mutation Refresh($refreshToken: String!) {
          refresh_token(refreshToken: $refreshToken) {
            token
            refresh_token
          }
        }`,
        variables: { refreshToken: refresh },
      }),
    });
    const json = await resp.json();
    const maybe = json?.data?.refresh_token ?? json?.data?.refreshToken ?? null;
    if (!maybe) throw new Error("Refresh failed");

    const newAccess = maybe.token;
    const newRefresh = maybe.refresh_token ?? maybe.refreshToken;

    // set rotated cookies server-side so response to client includes them
    cookieStore.set("access_token", newAccess, {
      httpOnly: true,
      path: "/",
      maxAge: 15 * 60,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    cookieStore.set("refresh_token", newRefresh, {
      httpOnly: true,
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    const user = await verify(newAccess);
    if (!allowedRoles.includes(user.role)) redirect("/");
    return user;
  } catch {
    redirect("/login");
  }
};
