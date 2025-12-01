// app/(main)/about/page.tsx
import Link from "next/link";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { Section } from "@/components/ui/Section";

export default function About() {
  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <GlowBackground />

      {/* Hero Section */}
      <Section className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))/70] bg-white/60 dark:bg-[hsl(var(--background))/50] px-3 py-1 text-xs text-[hsl(var(--charcoal))]">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--teal))]" />
          ESTABLISHED IN 2001
        </span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl leading-tight">
          About{" "}
          <span className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--cyan))] to-[hsl(var(--teal))] bg-clip-text text-transparent">
            SMEClabs
          </span>
        </h1>

        <p className="mt-4 text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
          Pioneering excellence in technology and management education for over two decades, empowering the next generation of professionals.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-[hsl(var(--primary))] text-white px-5 py-3 font-medium shadow-[var(--shadow)] hover:bg-[hsl(var(--primary-dark))] transition"
          >
            Get in Touch
          </Link>
          <Link
            href="#courses"
            className="inline-flex items-center justify-center rounded-xl border border-[hsl(var(--border))] px-5 py-3 font-medium hover:bg-[hsl(var(--muted))] transition"
          >
            Explore Courses
          </Link>
        </div>
      </Section>

      {/* Our Story Section */}
      <Section className="bg-gradient-to-b from-white/60 to-white/20 dark:from-[hsl(var(--background))/40] dark:to-[hsl(var(--background))/10]">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Our{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--cyan))] to-[hsl(var(--teal))] bg-clip-text text-transparent">
                Story
              </span>
            </h2>
            <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              Founded in 2001, SMEClabs has grown from a small training center in Kochi to India&apos;s premier institute for technology and management courses. With a focus on bridging the gap between academia and industry, we have trained over 100,000 students, many of whom now hold key positions in top global companies.
            </p>
            <p className="mt-4 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              Our journey is marked by innovation, partnerships with industry leaders like NSDC, SAP, and JAIN University, and a commitment to providing certified, job-oriented training.
            </p>

            <ul className="mt-6 space-y-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">
                  ✓
                </span>{" "}
                20+ Years of Excellence
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">
                  ✓
                </span>{" "}
                Government-Approved Certifications
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[hsl(var(--teal))/15] text-[hsl(var(--teal))] inline-flex items-center justify-center">
                  ✓
                </span>{" "}
                Global Alumni Network
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-6 text-center">
            <div className="h-64 w-full rounded-2xl bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">
              [Timeline Image or Infographic]
            </div>
            <p className="mt-4 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              Our journey from 2001 to today
            </p>
          </div>
        </div>
      </Section>

      {/* Mission & Vision Section */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Mission & Vision
          </h2>
          <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            Guiding principles that drive our success and commitment to students.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition">
            <h3 className="text-xl font-semibold">Our Mission</h3>
            <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              To provide accessible, high-quality training in emerging technologies and management, fostering skill development that leads to meaningful careers and contributes to India&apos;s growth as a knowledge economy.
            </p>
          </div>

          <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition">
            <h3 className="text-xl font-semibold">Our Vision</h3>
            <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              To be the global leader in vocational education, innovating curricula that align with industry needs and empowering individuals to achieve their full potential in a rapidly evolving world.
            </p>
          </div>
        </div>
      </Section>

      {/* Faculty & Team Section */}
      <Section className="bg-[hsl(var(--muted))/60] dark:bg-[hsl(var(--surface-elev-1))/30]">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Our Expert Faculty
          </h2>
          <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            Meet the industry veterans who guide our students to success.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <figure className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-4 text-center">
            <div className="h-32 w-32 rounded-full mx-auto bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">
              [Faculty Photo]
            </div>
            <figcaption className="mt-3 text-sm font-semibold">
              Dr. John Doe
            </figcaption>
            <p className="text-xs text-[hsl(var(--charcoal))]">
              Head of IT Department
            </p>
          </figure>

          <figure className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-4 text-center">
            <div className="h-32 w-32 rounded-full mx-auto bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">
              [Faculty Photo]
            </div>
            <figcaption className="mt-3 text-sm font-semibold">
              Prof. Jane Smith
            </figcaption>
            <p className="text-xs text-[hsl(var(--charcoal))]">
              Automation Expert
            </p>
          </figure>

          <figure className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-4 text-center">
            <div className="h-32 w-32 rounded-full mx-auto bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">
              [Faculty Photo]
            </div>
            <figcaption className="mt-3 text-sm font-semibold">
              Eng. Michael Lee
            </figcaption>
            <p className="text-xs text-[hsl(var(--charcoal))]">
              Electrical Engineering Lead
            </p>
          </figure>

          <figure className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] p-4 text-center">
            <div className="h-32 w-32 rounded-full mx-auto bg-[hsl(var(--muted))] flex items-center justify-center text-xs text-[hsl(var(--charcoal))]">
              [Faculty Photo]
            </div>
            <figcaption className="mt-3 text-sm font-semibold">
              Dr. Emily Chen
            </figcaption>
            <p className="text-xs text-[hsl(var(--charcoal))]">
              Management Courses Director
            </p>
          </figure>
        </div>
      </Section>

      {/* Achievements Section */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Our Achievements
          </h2>
          <p className="mt-3 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            Milestones that highlight our impact and dedication.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition text-center">
            <h3 className="text-4xl font-bold text-[hsl(var(--primary))]">
              100K+
            </h3>
            <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              Students Trained
            </p>
          </div>

          <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition text-center">
            <h3 className="text-4xl font-bold text-[hsl(var(--cyan))]">95%</h3>
            <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              Placement Rate
            </p>
          </div>

          <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition text-center">
            <h3 className="text-4xl font-bold text-[hsl(var(--teal))]">50+</h3>
            <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              Corporate Partners
            </p>
          </div>

          <div className="rounded-3xl border border-[hsl(var(--border))] p-6 bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] hover:shadow-[var(--shadow-strong)] transition text-center">
            <h3 className="text-4xl font-bold text-[hsl(var(--primary))]">
              20+
            </h3>
            <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              Years of Experience
            </p>
          </div>
        </div>
      </Section>

      {/* Call to Action Section */}
      <Section className="bg-gradient-to-b from-white/60 to-white/20 dark:from-[hsl(var(--background))/40] dark:to-[hsl(var(--background))/10] text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Join the SMEClabs Family
        </h2>
        <p className="mt-3 text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
          Discover how we can help you achieve your career goals with our expert-led courses and dedicated support.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] text-white px-5 py-3 font-medium shadow-[var(--shadow)] hover:opacity-95 transition"
          >
            Enroll Now
          </Link>
        </div>
      </Section>
    </div>
  );
}