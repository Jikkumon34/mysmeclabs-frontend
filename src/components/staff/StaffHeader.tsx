"use client";

import { ThemeToggle } from "../home/ThemeToggle";
import LogoutButton from "../core/LogoutButton";

export default function StaffHeader() {
    return (
        <header className="sticky top-0 z-30 border-b border-[hsl(var(--border))] backdrop-blur bg-white/70 dark:bg-[hsl(var(--background))/50]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] font-medium">
                        Staff Dashboard
                    </div>
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <LogoutButton />
                    </div>
                </div>
            </div>
        </header>
    );
}
