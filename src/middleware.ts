import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Define protected routes and their required roles
    const protectedRoutes = [
        { path: "/student", role: "STUDENT" },
        { path: "/staff", role: "STAFF" },
        { path: "/admin", role: "ADMIN" },
    ];

    const matchedRoute = protectedRoutes.find((route) =>
        pathname.startsWith(route.path)
    );

    if (matchedRoute) {
        const accessToken = request.cookies.get("access_token")?.value;
        const refreshToken = request.cookies.get("refresh_token")?.value;

        if (!accessToken && !refreshToken) {
            return NextResponse.redirect(new URL("/login", request.url));
        }

        if (accessToken) {
            try {
                const secret = new TextEncoder().encode(JWT_SECRET);
                const { payload } = await jwtVerify(accessToken, secret);

                const userRole = (payload as { role?: string }).role;

                if (userRole !== matchedRoute.role) {
                    // Redirect to home or unauthorized page if role doesn't match
                    // For now, redirect to home
                    return NextResponse.redirect(new URL("/", request.url));
                }

                return NextResponse.next();

            } catch {
                // Token invalid or expired
                // If we have a refresh token, we let it pass to the page/layout
                // where requireAuth (server component) will handle the refresh.
                if (refreshToken) {
                    return NextResponse.next();
                }
                return NextResponse.redirect(new URL("/login", request.url));
            }
        }

        // If only refresh token exists, let it pass for server-side refresh
        if (refreshToken) {
            return NextResponse.next();
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};
