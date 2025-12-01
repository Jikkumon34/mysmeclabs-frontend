// components/Sidebar.tsx (updated with My Courses active)
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Sidebar({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}) {
    const pathname = usePathname();
    const activeClass = "flex items-center gap-3 rounded-lg px-3 py-2.5 bg-[hsl(var(--primary))/10] text-[hsl(var(--primary))] font-semibold";
    const normalClass = "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] transition-colors";

    return (
        <aside
            id="sidebar"
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[hsl(var(--background))/70] border-r border-[hsl(var(--border))] backdrop-blur-lg flex-col transition-transform duration-300 ease-in-out lg:flex ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        >
            <div className="flex h-16 items-center justify-between px-6 border-b border-[hsl(var(--border))] flex-shrink-0">
                <Link href="/" className="flex items-center gap-2" onClick={onClose}>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--cyan))] text-white shadow-[var(--shadow)]">S</span>
                    <span className="font-semibold tracking-tight text-lg">SMEClabs</span>
                </Link>
                <button
                    id="sidebar-close"
                    className="lg:hidden text-[hsl(var(--charcoal))] hover:text-[hsl(var(--foreground))]"
                    onClick={onClose}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                <Link
                    href="/student"
                    className={pathname === '/student' ? activeClass : normalClass}
                    onClick={onClose}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                    </svg>
                    Dashboard
                </Link>
                <Link
                    href="/student/courses"
                    className={pathname === '/student/courses' ? activeClass : normalClass}
                    onClick={onClose}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3.5a1 1 0 00.002 1.84L5.5 8.118v4.242a1 1 0 00.553.894l4 2a1 1 0 00.894 0l4-2a1 1 0 00.553-.894V8.118l2.89-1.446a1 1 0 00.002-1.84l-7-3.5zM6.5 9.422l-2-1V6.84l2 1v1.582zm7 0l2-1V6.84l-2 1v1.582zM12 13.118V9.422l-2 1v3.696l2-1z" />
                    </svg>
                    My Courses
                </Link>
                <Link
                    href="/student/schedule"
                    className={pathname === '/student/schedule' ? activeClass : normalClass}
                    onClick={onClose}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    Schedule
                </Link>
                <Link
                    href="/student/placements"
                    className={pathname === '/student/placements' ? activeClass : normalClass}
                    onClick={onClose}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                    Placements
                </Link>
                <Link
                    href="/student/resources"
                    className={pathname === '/student/resources' ? activeClass : normalClass}
                    onClick={onClose}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                    Resources
                </Link>
                <Link
                    href="/student/referrals"
                    className={pathname === '/student/referrals' ? activeClass : normalClass}
                    onClick={onClose}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                    Referrals
                </Link>
            </nav>
            <div className="p-4 border-t border-[hsl(var(--border))]">
                <div className="flex items-center gap-3">
                    <Image
                        src="https://ui-avatars.com/api/?name=Rohan+Verma&background=random"
                        alt="User avatar"
                        width={40}   // h-10
                        height={40}  // w-10
                        className="h-10 w-10 rounded-full"
                        unoptimized
                    />
                    <div className="flex-1">
                        <div className="text-sm font-medium">Rohan Verma</div>
                        <a href="#" className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] hover:underline">View Profile</a>
                    </div>
                    <a href="#" className="text-[hsl(var(--charcoal))] hover:text-[hsl(var(--foreground))]" aria-label="Logout">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V5.414l7.293 7.293a1 1 0 001.414-1.414L5.414 4H15a1 1 0 100-2H4a1 1 0 00-1 1z" clipRule="evenodd" />
                        </svg>
                    </a>
                </div>
            </div>
        </aside>
    );
}