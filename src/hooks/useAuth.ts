"use client";

import { useState, useEffect } from "react";
import { UserPayload } from "@/types";

export function useAuth() {
    const [user, setUser] = useState<UserPayload | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // This is a placeholder. In a real app, you might fetch this from an API
        // or decode a cookie if it's accessible (though httpOnly cookies aren't).
        // For now, we'll rely on server-side props or a specific API endpoint /api/me

        const checkAuth = async () => {
            try {
                // Example: fetch /api/auth/me
                // const res = await fetch("/api/auth/me");
                // if (res.ok) {
                //   const data = await res.json();
                //   setUser(data.user);
                // }
            } catch (error) {
                console.error("Auth check failed", error);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    return { user, loading };
}
