import { cn } from "@/utils/cn";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    containerClassName?: string;
}

export function Section({
    children,
    className,
    containerClassName,
    ...props
}: SectionProps) {
    return (
        <section className={cn("py-20", className)} {...props}>
            <div
                className={cn(
                    "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    containerClassName
                )}
            >
                {children}
            </div>
        </section>
    );
}
