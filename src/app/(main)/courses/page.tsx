// app/courses/page.tsx
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { createApolloClientServer } from "@/lib/apolloClient.server";
import { gql } from "@apollo/client";


export const metadata: Metadata = {
  title: "Courses — SMEClabs",
  description:
    "Explore our comprehensive range of software courses in web development, data science, cybersecurity, and more.",
};

/**
 * Minimal GraphQL query — only the fields the page actually uses.
 */
const GET_COURSES_MINIMAL = gql`
  query GetCoursesMinimal {
    courses(isMain: true, isActive: true){
      id
      slug
      name
      description
      recommendedDuration
      level
      department {
        name
      }
      presentation {
        thumbnailUrl
        bannerUrl
        shortDescription
        totalHours
      }
    }
  }
`;

/* TypeScript shapes for the minimal response */
type CoursePresentation = {
  thumbnailUrl?: string | null;
  bannerUrl?: string | null;
  shortDescription?: string | null;
  totalHours?: number | null;
};

type Department = {
  name?: string | null;
};

type Course = {
  id: number;
  slug?: string | null;
  name: string;
  description?: string | null;
  recommendedDuration?: number | null;
  level?: number | null;
  department?: Department | null;
  presentation?: CoursePresentation | null;
};

export default async function CoursesPage() {
  const client = createApolloClientServer();
  const resp = await client.query<{ courses: Course[] }>({ query: GET_COURSES_MINIMAL });

  const courses = resp?.data?.courses ?? [];

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      {/* Decorative background glows (unchanged) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[hsl(var(--primary))/0.2] blur-3xl" />
        <div className="absolute top-64 -left-20 h-80 w-80 rounded-full bg-[hsl(var(--cyan))/0.2] blur-3xl" />
      </div>

      {/* Hero */}
      <section className="py-20 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Explore Our Courses</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
            Find the perfect program to launch or advance your career in technology. Our courses are crafted by industry
            experts to provide you with the most in-demand skills.
          </p>
        </div>
      </section>

      {/* Courses grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              // Use thumbnail first, then banner, then a local placeholder (keeps visual same as before)
              const image =
                course.presentation?.thumbnailUrl ??
                course.presentation?.bannerUrl ??
                `https://placehold.co/600x400/3b82f6/white?text=${course.name.split(" ").join("+")}`;

              const categoryLabel = course.department?.name ?? "General";
              const categoryColor =
                course.level === 1
                  ? "text-[hsl(var(--primary))]"
                  : course.level === 2
                  ? "text-[hsl(var(--cyan))]"
                  : "text-[hsl(var(--teal))]";

              return (
                <article
                  key={course.id}
                  className="flex flex-col rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] overflow-hidden group hover:shadow-[var(--shadow)] transition"
                >
                  <Image
                    src={image}
                    alt={course.name}
                    width={500}
                    height={300}
                    className="h-48 w-full object-cover"
                    unoptimized
                  />
                  <div className="p-6 flex flex-col flex-grow">
                    <span className={`text-xs font-semibold uppercase tracking-wider ${categoryColor}`}>
                      {categoryLabel}
                    </span>

                    <h3 className="mt-2 text-xl font-bold">{course.name}</h3>

                    <p className="mt-2 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                      {course.description ?? course.presentation?.shortDescription ?? ""}
                    </p>

                    <div className="mt-4 flex-grow" />

                    <div className="mt-4 flex justify-between items-center text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                      <span>🕒 {course.recommendedDuration ?? course.presentation?.totalHours ?? "—"} hours</span>
                      <span>🎓 Level {course.level ?? "—"}</span>
                    </div>

                    <Link
                      href={`/courses/${course.slug ?? ""}`}
                      className="mt-6 w-full text-center inline-flex items-center justify-center rounded-xl bg-[hsl(var(--foreground))] text-white dark:bg-[hsl(var(--surface-elev-1))] dark:text-[hsl(var(--foreground))] px-4 py-2 font-medium hover:opacity-90 transition"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
