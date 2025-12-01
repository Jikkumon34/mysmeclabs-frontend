// app/student/schedule/page.tsx
export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <section className="mb-8 md:mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Your Schedule</h1>
        <p className="mt-1 text-sm sm:text-base text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Here&apos;s your schedule for October 2025.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2">
          <div className="card p-4 md:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 md:mb-4">
              <h2 className="text-lg sm:text-xl font-bold">October 2025</h2>
              <div className="flex items-center gap-1 md:gap-2 mt-2 sm:mt-0">
                <button className="p-1 md:p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="px-2 py-1 md:px-3 md:py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition-colors">Today</button>
                <button className="p-1 md:p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-0.5 md:gap-1 text-center text-xs md:text-sm">
              <div className="py-1 md:py-2 font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Sun</div>
              <div className="py-1 md:py-2 font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Mon</div>
              <div className="py-1 md:py-2 font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Tue</div>
              <div className="py-1 md:py-2 font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Wed</div>
              <div className="py-1 md:py-2 font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Thu</div>
              <div className="py-1 md:py-2 font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Fri</div>
              <div className="py-1 md:py-2 font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Sat</div>

              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">28</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">29</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">30</div>
              <div className="py-1 md:py-2">1</div>
              <div className="relative py-1 md:py-2 font-bold text-white bg-[hsl(var(--primary))] rounded-full">2</div>
              <div className="py-1 md:py-2">3</div>
              <div className="py-1 md:py-2">4</div>

              <div className="py-1 md:py-2">5</div>
              <div className="py-1 md:py-2">6</div>
              <div className="py-1 md:py-2">7</div>
              <div className="py-1 md:py-2">8</div>
              <div className="py-1 md:py-2">9</div>
              <div className="py-1 md:py-2">10</div>
              <div className="py-1 md:py-2">11</div>

              <div className="py-1 md:py-2">12</div>
              <div className="py-1 md:py-2">13</div>
              <div className="py-1 md:py-2">14</div>
              <div className="py-1 md:py-2">15</div>
              <div className="py-1 md:py-2">16</div>
              <div className="py-1 md:py-2">17</div>
              <div className="py-1 md:py-2">18</div>

              <div className="py-1 md:py-2">19</div>
              <div className="py-1 md:py-2">20</div>
              <div className="py-1 md:py-2">21</div>
              <div className="py-1 md:py-2">22</div>
              <div className="py-1 md:py-2">23</div>
              <div className="py-1 md:py-2 border-t border-b border-[hsl(var(--border))] relative">
                <span className="flex items-center justify-center h-full">24</span>
                <div className="h-1 w-1 md:h-1.5 md:w-1.5 bg-[hsl(var(--primary))] rounded-full mx-auto mt-0.5 md:mt-1"></div>
              </div>
              <div className="py-1 md:py-2 border-t border-b border-[hsl(var(--border))] relative">
                <span className="flex items-center justify-center h-full">25</span>
                <div className="h-1 w-1 md:h-1.5 md:w-1.5 bg-red-500 rounded-full mx-auto mt-0.5 md:mt-1"></div>
              </div>

              <div className="py-1 md:py-2 border-t border-b border-[hsl(var(--border))] relative">
                <span className="flex items-center justify-center h-full">26</span>
                <div className="h-1 w-1 md:h-1.5 md:w-1.5 bg-amber-500 rounded-full mx-auto mt-0.5 md:mt-1"></div>
              </div>
              <div className="py-1 md:py-2 border-t border-b border-[hsl(var(--border))] relative">
                <span className="flex items-center justify-center h-full">27</span>
                <div className="h-1 w-1 md:h-1.5 md:w-1.5 bg-[hsl(var(--teal))] rounded-full mx-auto mt-0.5 md:mt-1"></div>
              </div>
              <div className="py-1 md:py-2">28</div>
              <div className="py-1 md:py-2">29</div>
              <div className="py-1 md:py-2">30</div>
              <div className="py-1 md:py-2">31</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">1</div>

              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">2</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">3</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">4</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">5</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">6</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">7</div>
              <div className="text-[hsl(var(--muted-foreground))] py-1 md:py-2">8</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6 md:space-y-8">
          <div>
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">Upcoming Today & Tomorrow</h2>
            <div className="card p-4 md:p-6 space-y-3 md:space-y-4">
              <p className="text-xs md:text-sm font-medium text-[hsl(var(--foreground))]">Thursday, 02 October</p>
              <p className="text-xs md:text-sm text-center py-3 md:py-4 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">No events scheduled for today.</p>

              <div className="border-t border-[hsl(var(--border))] pt-3 md:pt-4">
                <p className="text-xs md:text-sm font-medium text-[hsl(var(--foreground))]">Friday, 03 October</p>
                <div className="flex gap-3 md:gap-4 mt-1 md:mt-2">
                  <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--primary))/10] px-2 md:px-3 py-1.5 md:py-2">
                    <p className="font-bold text-[hsl(var(--primary))] text-xs md:text-base">10:00</p>
                    <p className="text-xs text-[hsl(var(--primary))]">AM</p>
                  </div>
                  <div>
                    <p className="font-semibold text-xs md:text-base">PLC & SCADA - Lab Session</p>
                    <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Ends at 1:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight mb-3 md:mb-4">This Week</h2>
            <div className="card p-4 md:p-6 space-y-3 md:space-y-4">
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--primary))/10] px-2 md:px-3 py-1.5 md:py-2 w-16 md:w-20">
                  <p className="font-bold text-[hsl(var(--primary))] text-sm md:text-base">24</p>
                  <p className="text-xs text-[hsl(var(--primary))]">OCT</p>
                </div>
                <div>
                  <p className="font-semibold text-xs md:text-base">PLC & SCADA - Lab Session</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Tomorrow, 10:00 AM - 1:00 PM IST</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 text-center rounded-lg bg-red-500/10 px-2 md:px-3 py-1.5 md:py-2 w-16 md:w-20">
                  <p className="font-bold text-red-600 dark:text-red-300 text-sm md:text-base">25</p>
                  <p className="text-xs text-red-600 dark:text-red-300">OCT</p>
                </div>
                <div>
                  <p className="font-semibold text-xs md:text-base">Assignment 3 Submission Deadline</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Due Wednesday, 11:59 PM IST</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 text-center rounded-lg bg-amber-500/10 px-2 md:px-3 py-1.5 md:py-2 w-16 md:w-20">
                  <p className="font-bold text-amber-600 dark:text-amber-300 text-sm md:text-base">26</p>
                  <p className="text-xs text-amber-600 dark:text-amber-300">OCT</p>
                </div>
                <div>
                  <p className="font-semibold text-xs md:text-base">Holiday: Onam</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Institute closed</p>
                </div>
              </div>
              <div className="flex gap-3 md:gap-4">
                <div className="flex-shrink-0 text-center rounded-lg bg-[hsl(var(--teal))/10] px-2 md:px-3 py-1.5 md:py-2 w-16 md:w-20">
                  <p className="font-bold text-[hsl(var(--teal))] text-sm md:text-base">27</p>
                  <p className="text-xs text-[hsl(var(--teal))]">OCT</p>
                </div>
                <div>
                  <p className="font-semibold text-xs md:text-base">Guest Lecture: Industry 4.0</p>
                  <p className="text-xs md:text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Friday, 3:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}