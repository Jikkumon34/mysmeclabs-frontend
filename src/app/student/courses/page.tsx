// app/student/courses/page.tsx
"use client";
import Image from "next/image";
import { useState } from "react";

export default function MyCoursesPage() {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  const toggleModule = (index: number) => {
    setExpandedModule(expandedModule === index ? null : index);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="mb-8 md:mb-10">
        <p className="text-xs md:text-sm font-semibold text-[hsl(var(--primary))]">IN PROGRESS</p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mt-1">PG Diploma in Industrial Automation</h1>
        <p className="mt-2 text-base md:text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Master PLC, SCADA, HMI, and VFDs to design and maintain modern automated systems.</p>
        <div className="mt-4 md:mt-6">
          <div className="flex justify-between text-xs md:text-sm mb-1">
            <span className="font-medium">Overall Progress</span>
            <span className="font-bold text-[hsl(var(--primary))]">75% Complete</span>
          </div>
          <div className="w-full bg-[hsl(var(--muted))] dark:bg-[hsl(var(--border))] rounded-full h-2 md:h-2.5">
            <div className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] h-2 md:h-2.5 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <section>
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">Curriculum</h2>
            <div className="space-y-3 md:space-y-4">
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40]">
                <button
                  onClick={() => toggleModule(0)}
                  className="w-full flex justify-between items-center p-3 md:p-4 text-left"
                >
                  <span className="font-semibold text-sm md:text-base">Module 1: Introduction to PLCs</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 md:h-5 md:w-5 transform transition-transform ${expandedModule === 0 ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`border-t border-[hsl(var(--border))] p-3 md:p-4 space-y-2 ${expandedModule === 0 ? 'block' : 'hidden'}`}>
                  <a href="#" className="flex items-center gap-2 md:gap-3 p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[hsl(var(--teal))]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 101.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="flex-1 text-xs md:text-sm">1.1: What is a PLC?</span>
                    <span className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">12 min</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 md:gap-3 p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[hsl(var(--teal))]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 101.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="flex-1 text-xs md:text-sm">1.2: Ladder Logic Basics</span>
                    <span className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">25 min</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40]">
                <button
                  onClick={() => toggleModule(1)}
                  className="w-full flex justify-between items-center p-3 md:p-4 text-left"
                >
                  <span className="font-semibold text-sm md:text-base">Module 2: SCADA & HMI</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 md:h-5 md:w-5 transform transition-transform ${expandedModule === 1 ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`border-t border-[hsl(var(--border))] p-3 md:p-4 space-y-2 ${expandedModule === 1 ? 'block' : 'hidden'}`}>
                  <a href="#" className="flex items-center gap-2 md:gap-3 p-2 rounded-lg bg-[hsl(var(--primary))/10] ring-2 ring-[hsl(var(--primary))]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[hsl(var(--primary))]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 5.555a1 1 0 011.89 0l1.268 3.882a1 1 0 00.95.69h4.088a1 1 0 01.594 1.81l-3.308 2.4a1 1 0 00-.364 1.118l1.268 3.882a1 1 0 01-1.532 1.118L10 15.347l-3.308 2.4a1 1 0 01-1.532-1.118l1.268-3.882a1 1 0 00-.364-1.118l-3.308-2.4a1 1 0 01.594-1.81h4.088a1 1 0 00.95-.69L9.555 5.555z" clipRule="evenodd" />
                    </svg>
                    <span className="flex-1 font-semibold text-[hsl(var(--primary))] text-xs md:text-sm">2.1: SCADA System Architecture (Current)</span>
                    <span className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">18 min</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 md:gap-3 p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="flex-1 text-xs md:text-sm">2.2: HMI Screen Design</span>
                    <span className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">30 min</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] opacity-60">
                <div className="w-full flex justify-between items-center p-3 md:p-4 text-left">
                  <span className="font-semibold text-sm md:text-base">Module 3: VFDs and Motor Control (Locked)</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-1 space-y-6 md:space-y-8">
          <section>
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">About this course</h2>
            <div className="card p-4 md:p-6 space-y-3 md:space-y-4 text-xs md:text-sm">
              <div className="flex items-center gap-2 md:gap-3">
<Image
  src="https://ui-avatars.com/api/?name=John+Mathew&background=random"
  alt="Mentor avatar"
  width={40}   // h-10 in Tailwind = 40px
  height={40}  // w-10 in Tailwind = 40px
  className="h-8 w-8 md:h-10 md:w-10 rounded-full"
  unoptimized
/>
                <div>
                  <p className="font-semibold">Mr. John Mathew</p>
                  <p className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Course Mentor</p>
                </div>
              </div>
              <div className="border-t border-[hsl(var(--border))] pt-2 md:pt-4"></div>
              <p><strong className="font-semibold">Duration:</strong> 6 Months</p>
              <p><strong className="font-semibold">Skill Level:</strong> Intermediate</p>
              <p><strong className="font-semibold">Certificate:</strong> Available upon completion</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">Assignments</h2>
            <div className="card p-4 md:p-6 space-y-3 md:space-y-4">
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--muted))] px-2 md:px-3 py-1.5 md:py-2">
                  <p className="font-bold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] text-sm md:text-base">27</p>
                  <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">AUG</p>
                </div>
                <div>
                  <p className="font-semibold text-xs md:text-base">Assignment 3: SCADA Logic</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Due Wednesday, 11:59 PM IST</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4 opacity-60">
                <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--muted))] px-2 md:px-3 py-1.5 md:py-2">
                  <p className="font-bold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] text-sm md:text-base">10</p>
                  <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">SEP</p>
                </div>
                <div>
                  <p className="font-semibold text-xs md:text-base">Project 1: Motor Control Panel</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Upcoming</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">Resources</h2>
            <div className="space-y-2 md:space-y-3">
              <a href="#" className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:border-[hsl(var(--primary))] transition">
                <span className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-lg md:text-xl">📚</span>
                <span className="text-xs md:text-base">Lab Manuals</span>
              </a>
              <a href="#" className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:border-[hsl(var(--primary))] transition">
                <span className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-lg md:text-xl">💻</span>
                <span className="text-xs md:text-base">Software & Tools</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}