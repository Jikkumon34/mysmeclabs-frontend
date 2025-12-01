// app/student/page.tsx
export default function StudentDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="mb-8 md:mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Welcome back, Rohan!</h1>
        <p className="mt-1 text-sm sm:text-base text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Here&apos;s your learning snapshot for Thursday, 02 October 2025.</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 md:mb-10">
        <div className="card p-4 md:p-6 text-center sm:text-left">
          <div className="text-xs sm:text-sm font-medium text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Courses Enrolled</div>
          <div className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-extrabold">2</div>
        </div>
        <div className="card p-4 md:p-6 text-center sm:text-left">
          <div className="text-xs sm:text-sm font-medium text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Assignments Due</div>
          <div className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-extrabold">3</div>
        </div>
        <div className="card p-4 md:p-6 text-center sm:text-left">
          <div className="text-xs sm:text-sm font-medium text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Attendance</div>
          <div className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-extrabold">92%</div>
        </div>
        <div className="card p-4 md:p-6 text-center sm:text-left">
          <div className="text-xs sm:text-sm font-medium text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Placement Drives</div>
          <div className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-extrabold">5</div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">My Courses</h2>
            <div className="space-y-4 md:space-y-6">
              <div className="card p-4 md:p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-3 md:gap-4">
                  <div className="w-full sm:w-auto">
                    <p className="text-xs text-[hsl(var(--primary))] font-semibold">IN PROGRESS</p>
                    <h3 className="text-base md:text-lg font-semibold mt-1">PG Diploma in Industrial Automation</h3>
                    <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Mentor: Mr. John Mathew</p>
                  </div>
                  <a href="#" className="inline-flex items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium shadow-[var(--shadow)] hover:opacity-95 transition whitespace-nowrap w-full sm:w-auto mt-2 sm:mt-0">Continue Learning</a>
                </div>
                <div className="mt-3 md:mt-4">
                  <div className="flex justify-between text-xs md:text-sm mb-1">
                    <span>Progress</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-[hsl(var(--muted))] dark:bg-[hsl(var(--border))] rounded-full h-1.5 md:h-2">
                    <div className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] h-1.5 md:h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
              <div className="card p-4 md:p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-3 md:gap-4">
                  <div className="w-full sm:w-auto">
                    <p className="text-xs text-[hsl(var(--teal))] font-semibold">COMPLETED</p>
                    <h3 className="text-base md:text-lg font-semibold mt-1">Certified Python Full Stack Developer</h3>
                    <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Mentor: Mrs. Priya Nair</p>
                  </div>
                  <a href="#" className="inline-flex items-center justify-center rounded-xl border border-[hsl(var(--border))] px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium hover:bg-[hsl(var(--muted))] transition whitespace-nowrap w-full sm:w-auto mt-2 sm:mt-0">View Certificate</a>
                </div>
                <div className="mt-3 md:mt-4">
                  <div className="flex justify-between text-xs md:text-sm mb-1">
                    <span>Progress</span>
                    <span>100%</span>
                  </div>
                  <div className="w-full bg-[hsl(var(--muted))] dark:bg-[hsl(var(--border))] rounded-full h-1.5 md:h-2">
                    <div className="bg-gradient-to-r from-[hsl(var(--teal))] to-[hsl(var(--cyan))] h-1.5 md:h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">Resources</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <a href="#" className="card p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:border-[hsl(var(--primary))] hover:shadow-[var(--shadow-strong)] transition">
                <span className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-lg md:text-xl">📄</span>
                <span className="text-sm md:text-base font-medium">Course Materials</span>
              </a>
              <a href="#" className="card p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:border-[hsl(var(--primary))] hover:shadow-[var(--shadow-strong)] transition">
                <span className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-lg md:text-xl">💼</span>
                <span className="text-sm md:text-base font-medium">Placement Portal</span>
              </a>
              <a href="#" className="card p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:border-[hsl(var(--primary))] hover:shadow-[var(--shadow-strong)] transition">
                <span className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-lg md:text-xl">💬</span>
                <span className="text-sm md:text-base font-medium">Community Forum</span>
              </a>
              <a href="#" className="card p-3 md:p-4 flex items-center gap-3 md:gap-4 hover:border-[hsl(var(--primary))] hover:shadow-[var(--shadow-strong)] transition">
                <span className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0 rounded-xl bg-[hsl(var(--primary))/10] flex items-center justify-center text-lg md:text-xl">🆘</span>
                <span className="text-sm md:text-base font-medium">Help & Support</span>
              </a>
            </div>
          </section>
        </div>

        <div className="lg:col-span-1 space-y-6 md:space-y-8">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">Upcoming Schedule</h2>
            <div className="card p-4 md:p-6 space-y-3 md:space-y-4">
              <div className="flex gap-3 md:gap-4 items-start">
                <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--primary))/10] px-2 py-1.5 md:px-3 md:py-2">
                  <p className="font-bold text-[hsl(var(--primary))] text-sm md:text-base">26</p>
                  <p className="text-xs text-[hsl(var(--primary))]">AUG</p>
                </div>
                <div>
                  <p className="font-semibold text-sm md:text-base">PLC & SCADA - Lab Session</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-0.5">Tomorrow, 10:00 AM - 1:00 PM IST</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4 items-start">
                <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--muted))] px-2 py-1.5 md:px-3 md:py-2">
                  <p className="font-bold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] text-sm md:text-base">27</p>
                  <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">AUG</p>
                </div>
                <div>
                  <p className="font-semibold text-sm md:text-base">Assignment 3 Submission Deadline</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-0.5">Due Wednesday, 11:59 PM IST</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4 items-start">
                <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--muted))] px-2 py-1.5 md:px-3 md:py-2">
                  <p className="font-bold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] text-sm md:text-base">29</p>
                  <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">AUG</p>
                </div>
                <div>
                  <p className="font-semibold text-sm md:text-base">Guest Lecture: Industry 4.0</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] mt-0.5">Friday, 3:00 PM IST</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">Announcements</h2>
            <div className="card p-4 md:p-6 space-y-3 md:space-y-4">
              <div className="p-3 md:p-4 rounded-xl bg-[hsl(var(--primary))/10]">
                <p className="font-semibold text-xs md:text-sm mb-1 text-[hsl(var(--primary))]">Placement Drive: Infosys</p>
                <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">A new campus recruitment drive has been scheduled for Sept 5. Check the placement portal for eligibility and registration.</p>
              </div>
              <div className="p-3 md:p-4 rounded-xl bg-[hsl(var(--muted))/10]">
                <p className="font-semibold text-xs md:text-sm mb-1 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Holiday Notice</p>
                <p className="text-xs text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">The institute will be closed on August 28th for Onam celebrations. Classes will resume on August 29th.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}