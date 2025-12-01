// client-side helper: lib/authClient.ts
export async function logoutClient() {
  const res = await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
  const json = await res.json();
  return json;
}
