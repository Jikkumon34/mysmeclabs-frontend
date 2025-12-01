// components/Header.tsx (updated with Courses)
"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "../home/ThemeToggle";

export default function Header({
  onSidebarOpen,
}: {
  onSidebarOpen: () => void;
}) {
  const pathname = usePathname();
  let title = 'Student Dashboard';
  if (pathname === '/student/courses') title = 'My Courses / PG Diploma in Industrial Automation';
  if (pathname === '/student/placements') title = 'Placements';
  if (pathname === '/student/schedule') title = 'Schedule';
  if (pathname === 'student/referrals') title = 'Referrals';
  // Add more as needed

  return (
    <header className="sticky top-0 z-30 border-b border-[hsl(var(--border))] backdrop-blur bg-white/70 dark:bg-[hsl(var(--background))/50]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <button
            id="sidebar-open"
            className="lg:hidden text-[hsl(var(--charcoal))] hover:text-[hsl(var(--foreground))]"
            onClick={onSidebarOpen}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] hidden sm:block">
            {title}
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="flex items-center gap-2">
              <Image
                src="https://ui-avatars.com/api/?name=Rohan+Verma&background=random"
                alt="User avatar"
                width={32}
                height={32}
                className="rounded-full"
                unoptimized
              />
              <span className="hidden sm:inline text-sm font-medium">Rohan V.</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}