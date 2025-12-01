// app/api/auth/refresh/route.ts
import { NextResponse } from "next/server";
import { createApolloClientServer } from "@/lib/apolloClient.server";
import { gql } from "@apollo/client";

const REFRESH_MUTATION = gql`
  mutation Refresh($refreshToken: String!) {
    refresh_token(refreshToken: $refreshToken) {
      token
      refresh_token
    }
  }
`;

interface RefreshResponse {
  refresh_token: {
    token: string;
    refresh_token: string;
  };
}

export async function GET(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie") ?? "";
    const match =
      cookieHeader.match(/refresh_token=([^;]+)/) ??
      cookieHeader.match(/refreshToken=([^;]+)/);

    const refreshToken = match ? decodeURIComponent(match[1]) : null;

    if (!refreshToken) {
      return NextResponse.json({ error: "No refresh token" }, { status: 401 });
    }

    const client = createApolloClientServer();

    const { data } = await client.mutate<RefreshResponse>({
      mutation: REFRESH_MUTATION,
      variables: { refreshToken },
    });

    if (!data?.refresh_token) {
      return NextResponse.json({ error: "Unable to refresh" }, { status: 401 });
    }

    const newAccess = data.refresh_token.token;
    const newRefresh = data.refresh_token.refresh_token;

    const res = NextResponse.json({ ok: true });

    // rotate access_token
    res.cookies.set("access_token", newAccess, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60,
      path: "/",
      sameSite: "lax",
    });

    // rotate refresh_token
    res.cookies.set("refresh_token", newRefresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
      sameSite: "lax",
    });

    return res;
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Refresh failed";
    return NextResponse.json({ error: msg }, { status: 401 });
  }
}
