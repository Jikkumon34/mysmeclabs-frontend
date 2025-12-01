// app/staff/layout.tsx (Server Component)
import { requireAuth } from "@/lib/auth";
import StaffHeader from "@/components/staff/StaffHeader";

export default async function StaffLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    await requireAuth(["STAFF"]);

    return (
        <div>
            <StaffHeader />
            {children}
        </div>
    );
}
