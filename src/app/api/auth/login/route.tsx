// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { createApolloClientServer } from "@/lib/apolloClient.server";
import { gql } from "@apollo/client";

const LOGIN_MUTATION = gql`
  mutation Login($username: String!, $password: String!) {
    login(username: $username, password: $password) {
      token
      refreshToken
      user {
        id
        username
        role
        isVerified
      }
    }
  }
`;

// define mutation response type
interface LoginResponse {
  login: {
    token: string;
    refreshToken: string;
    user: {
      id: string;
      username: string;
      role: string;
      isVerified: boolean;
    };
  };
}

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();
    const client = createApolloClientServer();

    const { data } = await client.mutate<LoginResponse>({
      mutation: LOGIN_MUTATION,
      variables: { username, password },
    });



    if (!data?.login) {
      return NextResponse.json({ error: "Invalid login response" }, { status: 400 });
    }

    const accessToken = data.login.token;
   
    const refreshToken = data.login.refreshToken;
const res = NextResponse.json({ success: true, user: data.login.user });

    // detect whether request is actually HTTPS (works behind proxies that set x-forwarded-proto)
    const forwardedProto = req.headers.get("x-forwarded-proto") || "";
    const isSecureRequest = forwardedProto === "https" || req.url.startsWith("https:");

    // treat secure cookie only in real HTTPS / true production
    const cookieSecure = process.env.NODE_ENV === "production" && isSecureRequest;

    res.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure: cookieSecure,
      maxAge: 15 * 60,
      path: "/",
      sameSite: "lax",
    });

    res.cookies.set("refresh_token", refreshToken, {
      httpOnly: true,
      secure: cookieSecure,
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
      sameSite: "lax",
    });


    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Login failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
