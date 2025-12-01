import React from "react";

export function GlowBackground() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            {/* subtle right glow */}
            <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[hsl(var(--primary))/20] blur-3xl" />

            {/* subtle upper-left cyan */}
            <div className="absolute top-64 -left-20 h-80 w-80 rounded-full bg-[hsl(var(--cyan))/20] blur-3xl" />

            {/* stronger left-side blue gradient glow */}
            <div
                className="
            absolute top-36 -left-44
            h-[28rem] w-[28rem] rounded-full
            bg-gradient-to-br from-[hsl(var(--primary)/0.32)] via-[hsl(var(--cyan)/0.18)] to-transparent
            blur-[72px]
            transform-gpu -translate-x-6
            opacity-95
          "
            />

            {/* matching top-right soft glow */}
            <div
                className="
            absolute -top-28 right-8
            h-[26rem] w-[26rem] rounded-full
            bg-gradient-to-tr from-[hsl(var(--cyan)/0.30)] via-[hsl(var(--primary)/0.14)] to-transparent
            blur-[64px]
            transform-gpu translate-x-4 rotate-12
            opacity-90
          "
            />
        </div>
    );
}
