// app/student/placements/page.tsx
import Image from "next/image";
export default function PlacementsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="mb-8 md:mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Placements & Job Openings</h1>
        <p className="mt-1 text-sm sm:text-base text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Explore career opportunities and apply for the latest placement drives.</p>
      </section>

      <section className="mb-6 md:mb-8 flex flex-col sm:flex-row gap-3 md:gap-4 items-start sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search by role or company..."
            className="block w-full rounded-xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--background))/40] py-2 md:py-2.5 pl-8 md:pl-10 pr-3 text-xs md:text-sm outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
          />
        </div>
        <select className="block w-full sm:w-auto rounded-xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--background))/40] py-2 md:py-2.5 px-3 text-xs md:text-sm outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]">
          <option>Sort by: Latest</option>
          <option>Sort by: Deadline</option>
          <option>Sort by: Company A-Z</option>
        </select>
      </section>

      <div className="space-y-4 md:space-y-6">
        <div className="card p-4 md:p-6">
          <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
            <div className="flex-shrink-0 h-12 w-12 md:h-16 md:w-16 rounded-2xl bg-white p-2 flex items-center justify-center border border-[hsl(var(--border))]">
 <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1200px-Infosys_logo.svg.png"
                alt="Infosys Logo"
                width={64}
                height={64}
                className="object-contain"
                unoptimized
              />            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 md:gap-0">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-[hsl(var(--primary))]">Infosys</p>
                  <h3 className="text-base md:text-lg font-bold mt-1">Systems Engineer</h3>
                </div>
                <span className="mt-2 sm:mt-0 inline-flex items-center rounded-full bg-[hsl(var(--teal))/15] px-2 py-1 md:px-3 md:py-1 text-xs font-medium text-[hsl(var(--teal))]">Accepting Applications</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 md:gap-x-4 gap-y-2 text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                <span className="flex items-center gap-1 md:gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  Pune, Bangalore
                </span>
                <span className="flex items-center gap-1 md:gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 004 0V7.15c.22.071.41.164.567.267C13.868 7.59 14 7.89 14 8.25c0 .41-.336.75-.75.75h-2.5a.75.75 0 010-1.5h.5a.25.25 0 00.25-.25V6.5a.25.25 0 00-.25-.25h-1.5a.25.25 0 00-.25.25v.75c0 .138.112.25.25.25h.5a.75.75 0 010 1.5h-2.5a.75.75 0 01-.75-.75c0-.36.132-.66.433-.832z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0 2a10 10 0 100-20 10 10 0 000 20z" clipRule="evenodd" />
                  </svg>
                  ₹4.5 LPA
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Apply Before: <span className="font-medium">05 Sep 2025</span></p>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium shadow-[var(--shadow)] hover:opacity-95 transition">Apply Now</a>
          </div>
        </div>

        <div className="card p-4 md:p-6">
          <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
            <div className="flex-shrink-0 h-12 w-12 md:h-16 md:w-16 rounded-2xl bg-white p-2 flex items-center justify-center border border-[hsl(var(--border))]">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Siemens_logo.svg/2560px-Siemens_logo.svg.png"
                alt="Siemens Logo"
                width={64}
                height={64}
                className="object-contain"
                unoptimized
              />            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 md:gap-0">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-[hsl(var(--primary))]">Siemens</p>
                  <h3 className="text-base md:text-lg font-bold mt-1">Graduate Trainee Engineer (Automation)</h3>
                </div>
                <span className="mt-2 sm:mt-0 inline-flex items-center rounded-full bg-[hsl(var(--teal))/15] px-2 py-1 md:px-3 md:py-1 text-xs font-medium text-[hsl(var(--teal))]">Accepting Applications</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 md:gap-x-4 gap-y-2 text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                <span className="flex items-center gap-1 md:gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  Mumbai
                </span>
                <span className="flex items-center gap-1 md:gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 004 0V7.15c.22.071.41.164.567.267C13.868 7.59 14 7.89 14 8.25c0 .41-.336.75-.75.75h-2.5a.75.75 0 010-1.5h.5a.25.25 0 00.25-.25V6.5a.25.25 0 00-.25-.25h-1.5a.25.25 0 00-.25.25v.75c0 .138.112.25.25.25h.5a.75.75 0 010 1.5h-2.5a.75.75 0 01-.75-.75c0-.36.132-.66.433-.832z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0 2a10 10 0 100-20 10 10 0 000 20z" clipRule="evenodd" />
                  </svg>
                  ₹5.0 LPA
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Apply Before: <span className="font-medium">12 Sep 2025</span></p>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium shadow-[var(--shadow)] hover:opacity-95 transition">Apply Now</a>
          </div>
        </div>

        <div className="card p-4 md:p-6 opacity-60">
          <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
            <div className="flex-shrink-0 h-12 w-12 md:h-16 md:w-16 rounded-2xl bg-white p-2 flex items-center justify-center border border-[hsl(var(--border))]">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg"
                alt="Wipro Logo"
                width={64}
                height={64}
                className="object-contain"
                unoptimized
              />
                        </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 md:gap-0">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-[hsl(var(--primary))]">Wipro</p>
                  <h3 className="text-base md:text-lg font-bold mt-1">Full Stack Developer</h3>
                </div>
                <span className="mt-2 sm:mt-0 inline-flex items-center rounded-full bg-[hsl(var(--muted))/50] px-2 py-1 md:px-3 md:py-1 text-xs font-medium text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Application Closed</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 md:gap-x-4 gap-y-2 text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                <span className="flex items-center gap-1 md:gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  Kochi
                </span>
                <span className="flex items-center gap-1 md:gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 004 0V7.15c.22.071.41.164.567.267C13.868 7.59 14 7.89 14 8.25c0 .41-.336.75-.75.75h-2.5a.75.75 0 010-1.5h.5a.25.25 0 00.25-.25V6.5a.25.25 0 00-.25-.25h-1.5a.25.25 0 00-.25.25v.75c0 .138.112.25.25.25h.5a.75.75 0 010 1.5h-2.5a.75.75 0 01-.75-.75c0-.36.132-.66.433-.832z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0 2a10 10 0 100-20 10 10 0 000 20z" clipRule="evenodd" />
                  </svg>
                  ₹4.0 LPA
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Deadline was: <span className="font-medium">20 Aug 2025</span></p>
            <button disabled className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-[hsl(var(--muted))] text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium cursor-not-allowed">View Details</button>
          </div>
        </div>
      </div>

      <div className="mt-8 md:mt-10 flex justify-center items-center gap-2">
        <a href="#" className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 md:h-4 md:w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </a>
        <a href="#" className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white font-medium shadow-[var(--shadow)]">1</a>
        <a href="#" className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition">2</a>
        <a href="#" className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition">3</a>
        <a href="#" className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 md:h-4 md:w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </div>
  );
}