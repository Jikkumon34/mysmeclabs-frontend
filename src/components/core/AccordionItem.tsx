"use client"; // This component requires client-side state for interactivity
import { useState } from "react";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
}

export default function AccordionItem({ title, children }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-item">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="accordion-header flex justify-between items-center w-full p-4 text-left"
      >
        <span className="font-semibold">{title}</span>
        <svg
          className={`accordion-icon h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <div
        className={`accordion-content p-4 pt-0 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] ${isOpen ? "" : "hidden"}`}
      >
        {children}
      </div>
    </div>
  );
}