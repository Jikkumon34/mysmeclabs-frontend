// app/student/resources/page.tsx
export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="mb-8 md:mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Resource Center</h1>
        <p className="mt-1 text-sm sm:text-base text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Find all your course materials, placement guides, and tools here.</p>
      </section>

      <section className="mb-6 md:mb-8 space-y-3 md:space-y-4">
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
          <input
            type="search"
            placeholder="Search for a resource..."
            className="w-full pl-8 md:pl-11 pr-3 md:pr-4 py-2 md:py-3 bg-white/70 dark:bg-[hsl(var(--background))/40] border border-[hsl(var(--border))] rounded-xl focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-[hsl(var(--primary))] outline-none transition text-xs md:text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 md:gap-2">
          <button className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-lg bg-[hsl(var(--primary))] text-white transition">All</button>
          <button className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition">Course Materials</button>
          <button className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition">Software</button>
          <button className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition">Placements</button>
          <button className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition">General Docs</button>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="card p-4 md:p-6 flex flex-col">
          <div className="flex items-start justify-between">
            <span className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-xl md:text-2xl">📄</span>
          </div>
          <div className="flex-1 mt-3 md:mt-4">
            <h3 className="font-semibold text-base md:text-lg">PLC Lab Manual</h3>
            <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-1">Complete lab manual for the PG Diploma in Industrial Automation.</p>
          </div>
          <div className="mt-4 md:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            <span>PDF / 2.5 MB</span>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[hsl(var(--muted))] px-3 py-1.5 font-medium hover:bg-[hsl(var(--border))] transition">Download</a>
          </div>
        </div>

        <div className="card p-4 md:p-6 flex flex-col">
          <div className="flex items-start justify-between">
            <span className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-xl md:text-2xl">💻</span>
            <span className="text-xs font-semibold bg-[hsl(var(--teal))/20] text-[hsl(var(--teal))] px-1.5 md:px-2 py-0.5 md:py-1 rounded-full">NEW</span>
          </div>
          <div className="flex-1 mt-3 md:mt-4">
            <h3 className="font-semibold text-base md:text-lg">Automation Studio 7.0</h3>
            <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-1">Simulation software for circuit design. Link to student license portal.</p>
          </div>
          <div className="mt-4 md:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            <span>Link / External Site</span>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[hsl(var(--muted))] px-3 py-1.5 font-medium hover:bg-[hsl(var(--border))] transition">View Link</a>
          </div>
        </div>

        <div className="card p-4 md:p-6 flex flex-col">
          <div className="flex items-start justify-between">
            <span className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-xl md:text-2xl">🏢</span>
          </div>
          <div className="flex-1 mt-3 md:mt-4">
            <h3 className="font-semibold text-base md:text-lg">Infosys Placement Guide</h3>
            <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-1">Preparation guide for the upcoming Infosys campus drive.</p>
          </div>
          <div className="mt-4 md:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            <span>PDF / 800 KB</span>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[hsl(var(--muted))] px-3 py-1.5 font-medium hover:bg-[hsl(var(--border))] transition">Download</a>
          </div>
        </div>

        <div className="card p-4 md:p-6 flex flex-col">
          <div className="flex items-start justify-between">
            <span className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-xl md:text-2xl">📝</span>
          </div>
          <div className="flex-1 mt-3 md:mt-4">
            <h3 className="font-semibold text-base md:text-lg">Modern Resume Template</h3>
            <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-1">A professional resume template in DOCX format, approved by placement cell.</p>
          </div>
          <div className="mt-4 md:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            <span>DOCX / 150 KB</span>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[hsl(var(--muted))] px-3 py-1.5 font-medium hover:bg-[hsl(var(--border))] transition">Download</a>
          </div>
        </div>

        <div className="card p-4 md:p-6 flex flex-col">
          <div className="flex items-start justify-between">
            <span className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-xl md:text-2xl">🗓️</span>
          </div>
          <div className="flex-1 mt-3 md:mt-4">
            <h3 className="font-semibold text-base md:text-lg">Academic Calendar 2025-26</h3>
            <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-1">Official academic calendar with all key dates and holidays for the year.</p>
          </div>
          <div className="mt-4 md:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            <span>PDF / 500 KB</span>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[hsl(var(--muted))] px-3 py-1.5 font-medium hover:bg-[hsl(var(--border))] transition">Download</a>
          </div>
        </div>

        <div className="card p-4 md:p-6 flex flex-col">
          <div className="flex items-start justify-between">
            <span className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-xl md:text-2xl">📚</span>
          </div>
          <div className="flex-1 mt-3 md:mt-4">
            <h3 className="font-semibold text-base md:text-lg">Python Full Stack Notes</h3>
            <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-1">Consolidated lecture notes and code samples from the completed course.</p>
          </div>
          <div className="mt-4 md:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            <span>ZIP / 15 MB</span>
            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[hsl(var(--muted))] px-3 py-1.5 font-medium hover:bg-[hsl(var(--border))] transition">Download</a>
          </div>
        </div>
      </div>
    </div>
  );
}