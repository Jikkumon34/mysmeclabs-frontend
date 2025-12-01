// app/api/auth/logout/route.ts
import { NextResponse } from "next/server";
import { createApolloClientServer } from "@/lib/apolloClient.server";
import { gql } from "@apollo/client";

/**
 * POST /api/auth/logout
 * - tries to call the backend revoke mutation using the refresh token (best-effort)
 * - clears access_token and refresh_token cookies (httpOnly)
 */
export async function POST(req: Request) {
    try {
        // read refresh token from incoming cookie header
        const cookieHeader = req.headers.get("cookie") ?? "";
        const match = cookieHeader.match(/refresh_token=([^;]+)/) ?? cookieHeader.match(/refreshToken=([^;]+)/);
        const refreshToken = match ? decodeURIComponent(match[1]) : null;

        // best-effort: call backend revoke mutation to invalidate refresh token server-side
        if (refreshToken) {
            try {
                const client = createApolloClientServer();
                interface RevokeResponse {
                    revoke_token?: { revoked: boolean };
                    revokeToken?: { revoked: boolean };
                }
                // The GraphQL field on your Django schema was added as `revoke_token = jwt_mutations.Revoke.Field()`
                // but some libs use camelCase. We try the most likely variants and don't fail the logout
                const { data } = await client.mutate<RevokeResponse>({
                    mutation: gql`
            mutation Revoke($refreshToken: String!) {
              revoke_token(refreshToken: $refreshToken) {
                revoked
              }
            }
          `,
                    variables: { refreshToken },
                });

                // tolerant parsing — some libs return different shapes
                const revokeResp = data?.revoke_token ?? data?.revokeToken ?? data ?? null;
                // ignore success/failure; it's best-effort
            } catch (e) {
                // swallow: revoke failing should not block clearing cookies / logging out
                // optionally log the error server-side
                // console.error("Revoke call failed:", e);
            }
        }

        // Build response and clear cookies (set maxAge to 0 to delete)
        const res = NextResponse.json({ ok: true });

        res.cookies.set({
            name: "access_token",
            value: "deleted",
            httpOnly: true,
            path: "/",
            maxAge: 0,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        });

        res.cookies.set({
            name: "refresh_token",
            value: "deleted",
            httpOnly: true,
            path: "/",
            maxAge: 0,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        });

        return res;
    } catch (err) {
        return NextResponse.json({ ok: false, error: "Logout failed" }, { status: 500 });
    }
}
