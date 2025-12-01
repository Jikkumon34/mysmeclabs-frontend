"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutClient } from "@/lib/authClient";

export default function LogoutButton({ redirectTo = "/login" }: { redirectTo?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setLoading(true);
    try {
      await logoutClient();
      // push to login (or homepage)
      router.push(redirectTo);
    } catch {
      // ignore and redirect anyway
      router.push(redirectTo);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="px-3 py-2 rounded bg-[#00A99D] text-white disabled:opacity-60"
    >
      {loading ? "Logging out..." : "Logout"}
    </button>
  );
}
