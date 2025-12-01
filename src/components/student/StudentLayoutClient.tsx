"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function StudentLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div
        id="sidebar-backdrop"
        className={`fixed inset-0 bg-black/50 z-40 ${
          isSidebarOpen ? "" : "hidden"
        } lg:hidden`}
        onClick={() => setIsSidebarOpen(false)}
      ></div>
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header onSidebarOpen={() => setIsSidebarOpen(true)} />
        <div className="relative overflow-x-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[hsl(var(--primary))/20] blur-3xl"></div>
            <div className="absolute top-64 -left-20 h-80 w-80 rounded-full bg-[hsl(var(--cyan))/20] blur-3xl"></div>
          </div>
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </div>
  );
}
