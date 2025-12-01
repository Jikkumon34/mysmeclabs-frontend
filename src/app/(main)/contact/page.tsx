// app/(main)/contact/page.tsx
import Link from "next/link";

export default function Contact() {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Decorative background glows — matching the home and about pages for consistency */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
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

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))/70] bg-white/60 dark:bg-[hsl(var(--background))/50] px-3 py-1 text-xs text-[hsl(var(--charcoal))]">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--teal))]" />
            WE&apos;RE HERE TO HELP
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl leading-tight">
            Get in Touch with{" "}
            <span className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--cyan))] to-[hsl(var(--teal))] bg-clip-text text-transparent">
              SMEClabs
            </span>
          </h1>

          <p className="mt-4 text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
            Have questions about our courses, placements, or partnerships? Our team is ready to assist you.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link href="#form" className="inline-flex items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white px-5 py-3 font-medium shadow-[var(--shadow)] hover:bg-[hsl(var(--primary-dark))] transition">
              Send a Message
            </Link>
            <Link href="#faq" className="inline-flex items-center justify-center rounded-xl border border-[hsl(var(--border))] px-5 py-3 font-medium hover:bg-[hsl(var(--muted))] transition">
              View FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 bg-gradient-to-b from-white/60 to-white/20 dark:from-[hsl(var(--background))/40] dark:to-[hsl(var(--background))/10]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Contact{" "}
                <span className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--cyan))] to-[hsl(var(--teal))] bg-clip-text text-transparent">
                  Information
                </span>
              </h2>
              <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                Reach out to us via email, phone, or visit our campus. We&apos;re available Monday to Saturday from 9 AM to 6 PM.
              </p>

              <div className="mt-8 space-y-6 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">📍</span>
                  <p>SMEC Labs, 2nd Floor, Kaloor Complex, Kaloor, Kochi, Kerala, India - 682017</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">📧</span>
                  <a href="mailto:info@smeclabs.com" className="hover:text-[hsl(var(--primary))]">info@smeclabs.com</a>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">📞</span>
                  <a href="tel:+919995801205" className="hover:text-[hsl(var(--primary))]">+91 999 580 1205</a>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">🕒</span>
                  <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6">
              <div className="h-64 w-full rounded-2xl bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">[Google Map Embed or Image]</div>
              <p className="mt-4 text-sm text-center text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Our location in Kochi</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="form" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Send Us a Message</h2>
            <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Fill out the form below, and we&apos;ll get back to you within 24 hours.</p>
          </div>

          <form className="mt-12 mx-auto max-w-2xl rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6 grid gap-4">
            <div>
              <label htmlFor="name" className="text-sm font-medium">Full Name</label>
              <input id="name" name="name" type="text" autoComplete="name" className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" placeholder="Your full name" required />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium">Email Address</label>
              <input id="email" name="email" type="email" autoComplete="email" className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" placeholder="you@example.com" required />
            </div>

            <div>
              <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" placeholder="+91 1234567890" />
            </div>

            <div>
              <label htmlFor="subject" className="text-sm font-medium">Subject</label>
              <select id="subject" name="subject" className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]">
                <option value="">Select a subject</option>
                <option value="course-inquiry">Course Inquiry</option>
                <option value="placement-support">Placement Support</option>
                <option value="partnership">Partnership Opportunities</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium">Your Message</label>
              <textarea id="message" name="message" rows={6} className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-white/90 dark:bg-[hsl(var(--background))/40] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" placeholder="Tell us how we can help..." required />
            </div>

            <button type="submit" className="rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] px-5 py-3 text-white font-medium shadow-[var(--shadow)] hover:opacity-95 transition">
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-[hsl(var(--muted))/60] dark:bg-[hsl(var(--surface-elev-1))/30]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Find quick answers to common queries.</p>
          </div>

          <div className="mt-12 space-y-6">
            <details className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6">
              <summary className="text-lg font-semibold cursor-pointer">How can I enroll in a course?</summary>
              <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">You can enroll by visiting our courses page, selecting your desired program, and completing the online registration form. Alternatively, contact us for assistance.</p>
            </details>

            <details className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6">
              <summary className="text-lg font-semibold cursor-pointer">What are the payment options?</summary>
              <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">We accept bank transfers, credit/debit cards, UPI, and installment plans for select courses. Contact our admissions team for more details.</p>
            </details>

            <details className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6">
              <summary className="text-lg font-semibold cursor-pointer">Do you offer online courses?</summary>
              <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Yes, many of our courses are available online with live sessions, recorded lectures, and interactive forums.</p>
            </details>

            <details className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6">
              <summary className="text-lg font-semibold cursor-pointer">How does placement assistance work?</summary>
              <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">Our placement cell provides resume building, interview preparation, and connects you with our network of recruiters.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to Start Your Journey?</h2>
          <p className="mt-3 text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
            Contact us today and take the first step towards a successful career in technology and management.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link href="#form" className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] text-white px-5 py-3 font-medium shadow-[var(--shadow)] hover:opacity-95 transition">
              Send Message
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}