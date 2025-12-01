// app/student/layout.tsx
import { requireAuth } from "@/lib/auth";
import StudentLayoutClient from "@/components/student/StudentLayoutClient";

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  // Run auth check on the server
  await requireAuth(["STUDENT"]);


  return <StudentLayoutClient>{children}</StudentLayoutClient>;
}
