// components/Navbar.tsx (updated to match HTML's navbar, with mobile menu toggle; kept useState and ThemeToggle)

"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <header ref={navRef} className={`sticky top-0 z-50 border-b border-[hsl(var(--border))] backdrop-blur bg-white/70 dark:bg-[hsl(var(--background))/50]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] bg-clip-text text-transparent">smeclabs</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="/" className="hover:text-[hsl(var(--primary))]">Home</Link>
            <Link href="/courses" className="hover:text-[hsl(var(--primary))]">Courses</Link>
            <Link href="#placements" className="hover:text-[hsl(var(--primary))]">Placements</Link>
            <Link href="#recruiters" className="hover:text-[hsl(var(--primary))]">Recruiters</Link>
            <Link href="/about" className="hover:text-[hsl(var(--primary))]">About</Link>
            <Link href="/contact" className="hover:text-[hsl(var(--primary))]">Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="#contact" className="hidden sm:inline-flex items-center rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] px-4 py-2 text-white shadow-[var(--shadow)] hover:opacity-95 transition">Enquire Now</Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[hsl(var(--border))]"
              aria-label="Toggle menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className={`${isOpen ? '' : 'hidden'} md:hidden pb-4`}>
          <nav className="flex flex-col gap-2 text-sm">
            <Link href="/" className="rounded-lg px-3 py-2 hover:bg-[hsl(var(--muted))]" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/courses" className="rounded-lg px-3 py-2 hover:bg-[hsl(var(--muted))]" onClick={() => setIsOpen(false)}>Courses</Link>
            <Link href="#placements" className="rounded-lg px-3 py-2 hover:bg-[hsl(var(--muted))]" onClick={() => setIsOpen(false)}>Placements</Link>
            <Link href="#recruiters" className="rounded-lg px-3 py-2 hover:bg-[hsl(var(--muted))]" onClick={() => setIsOpen(false)}>Recruiters</Link>
            <Link href="/about" className="rounded-lg px-3 py-2 hover:bg-[hsl(var(--muted))]" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/contact" className="rounded-lg px-3 py-2 hover:bg-[hsl(var(--muted))]" onClick={() => setIsOpen(false)}>Contact</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}