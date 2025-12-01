// app/(main)/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Decorative background glows — existing subtle blobs + new left & top-right stronger glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* subtle right glow (existing) */}
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[hsl(var(--primary))/20] blur-3xl" />

        {/* subtle upper-left cyan (existing) */}
        <div className="absolute top-64 -left-20 h-80 w-80 rounded-full bg-[hsl(var(--cyan))/20] blur-3xl" />

        {/* NEW: stronger left-side blue gradient glow */}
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

        {/* NEW: matching top-right soft glow (mirrors the HTML example) */}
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

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))/70] bg-white/60 dark:bg-[hsl(var(--background))/50] px-3 py-1 text-xs text-[hsl(var(--charcoal))]">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--teal))]" />
            APPROVED BY GOVERNMENT OF INDIA
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl leading-tight">
            India&apos;s Best Center for{" "}
            <span className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--cyan))] to-[hsl(var(--teal))] bg-clip-text text-transparent">
              Technology & Management
            </span>{" "}
            Courses
          </h1>

          <p className="mt-4 text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
            Kickstart your career with our industry-leading courses, expert faculty, and a proven track record of over 100,000 placements.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link href="#contact" className="inline-flex items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white px-5 py-3 font-medium shadow-[var(--shadow)] hover:bg-[hsl(var(--primary-dark))] transition">
              Enroll Today
            </Link>
            <Link href="#courses" className="inline-flex items-center justify-center rounded-xl border border-[hsl(var(--border))] px-5 py-3 font-medium hover:bg-[hsl(var(--muted))] transition">
              Explore Courses
            </Link>
          </div>

          <div className="mt-12">
            <p className="text-sm font-semibold text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              OUR CERTIFICATIONS ARE ATTESTED & APPROVED BY
            </p>
            <div className="mt-4 flex justify-center items-center gap-8 md:gap-12 flex-wrap opacity-70">
              <span className="font-semibold text-[hsl(var(--charcoal))]">Govt. of India</span>
              <span className="font-semibold text-[hsl(var(--charcoal))]">NSDC</span>
              <span className="font-semibold text-[hsl(var(--charcoal))]">SAP</span>
              <span className="font-semibold text-[hsl(var(--charcoal))]">JAIN University</span>
              <span className="font-semibold text-[hsl(var(--charcoal))]">TUV Rheinland</span>
              <span className="font-semibold text-[hsl(var(--charcoal))]">NIELIT</span>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Explore Our Flagship Programs</h2>
            <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">We offer specialized training across multiple domains to meet industry demands.</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition text-center">
              <h3 className="mt-4 text-xl font-semibold">Industrial Courses</h3>
              <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Get hands-on training in industrial automation, instrumentation, and control systems.</p>
            </div>

            <div className="rounded-3xl border-2 border-[hsl(var(--primary))] p-6 bg-white dark:bg-[hsl(var(--surface-elev-1))] shadow-[var(--shadow)] transition text-center">
              <h3 className="mt-4 text-xl font-semibold">IT Courses</h3>
              <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Master in-demand skills like Python, Java, Data Science, AI/ML, and Full-Stack Development.</p>
            </div>

            <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition text-center">
              <h3 className="mt-4 text-xl font-semibold">Marine Courses</h3>
              <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Specialized courses for the maritime industry, including marine engineering and naval architecture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Placements Section */}
      <section id="placements" className="py-20 bg-gradient-to-b from-white/60 to-white/20 dark:from-[hsl(var(--background))/40] dark:to-[hsl(var(--background))/10]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                A Legacy of
                <span className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--cyan))] to-[hsl(var(--teal))] bg-clip-text text-transparent"> 100,000+ Placements</span>
              </h2>
              <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Our revamped syllabus is designed for everyone, accelerating learning and ensuring job readiness. We provide dedicated placement support to connect you with top companies.</p>

              <ul className="mt-6 space-y-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                <li className="flex items-start gap-3"><span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">✓</span> Industry-Aligned Curriculum</li>
                <li className="flex items-start gap-3"><span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">✓</span> Real-World Projects</li>
                <li className="flex items-start gap-3"><span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">✓</span> 100% Job Placement Assistance</li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <figure className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-4 text-center">
                <div className="h-24 w-24 rounded-full mx-auto bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">[Student Photo]</div>
                <figcaption className="mt-3 text-sm font-semibold">Jerin P J</figcaption>
                <p className="text-xs text-[hsl(var(--charcoal))]">Placed in Company</p>
              </figure>

              <figure className="rounded-2xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-4 text-center">
                <div className="h-24 w-24 rounded-full mx-auto bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">[Student Photo]</div>
                <figcaption className="mt-3 text-sm font-semibold">Adarsh M V</figcaption>
                <p className="text-xs text-[hsl(var(--charcoal))]">Placed in Company</p>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Domains Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Our Domains</h2>
            <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Comprehensive training across core engineering and technology fields.</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] hover:border-[hsl(var(--primary))] transition text-center">
              <h3 className="text-lg font-semibold">IT</h3>
            </div>
            <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] hover:border-[hsl(var(--cyan))] transition text-center">
              <h3 className="text-lg font-semibold">Electrical</h3>
            </div>
            <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] hover:border-[hsl(var(--teal))] transition text-center">
              <h3 className="text-lg font-semibold">Mechanical</h3>
            </div>
            <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] hover:border-[hsl(var(--primary))] transition text-center">
              <h3 className="text-lg font-semibold">Automation</h3>
            </div>
            <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] hover:border-[hsl(var(--cyan))] transition text-center">
              <h3 className="text-lg font-semibold">Civil</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiters Section */}
      <section id="recruiters" className="py-20 bg-[hsl(var(--muted))/60] dark:bg-[hsl(var(--surface-elev-1))/30]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">Our Top Recruiters</h2>
            <p className="mt-2 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">We partner with leading companies to create pathways to success for our students.</p>
          </div>

          <div className="mt-10 flex justify-center items-center gap-10 md:gap-16 flex-wrap opacity-80">
            <span className="font-bold text-lg text-[hsl(var(--charcoal))]">BOSCH</span>
            <span className="font-bold text-lg text-[hsl(var(--charcoal))]">Google</span>
            <span className="font-bold text-lg text-[hsl(var(--charcoal))]">Microsoft</span>
            <span className="font-bold text-lg text-[hsl(var(--charcoal))]">Schneider Electric</span>
            <span className="font-bold text-lg text-[hsl(var(--charcoal))]">SIEMENS</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Get in Touch for Your Training Needs</h2>
              <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Questions about courses or enrollment? Reach out, and we&apos;ll respond within 24 hours.</p>

              <div className="mt-8 space-y-4 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                <p>
                  <a href="mailto:info@smeclabs.com" className="flex items-center gap-3 hover:text-[hsl(var(--primary))]">📧 <span>info@smeclabs.com</span></a>
                </p>
                <p>
                  <a href="tel:+919995801205" className="flex items-center gap-3 hover:text-[hsl(var(--primary))]">📞 <span>+91 999 580 1205</span></a>
                </p>
                <p className="flex items-center gap-3">📍 <span>Kochi, Kerala, India</span></p>
              </div>
            </div>

            <form className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6 grid gap-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input id="name" name="name" type="text" autoComplete="name" className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" placeholder="Your name" required />
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" placeholder="you@example.com" required />
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={5} className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" placeholder="Tell us about your interests..." required />
              </div>

              <button type="submit" className="rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] px-5 py-3 text-white font-medium shadow-[var(--shadow)] hover:opacity-95 transition">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
