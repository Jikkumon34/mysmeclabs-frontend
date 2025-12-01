// app/courses/[slug]/page.tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { gql } from "@apollo/client";
import { createApolloClientServer } from "@/lib/apolloClient.server";

export const revalidate = 60; // adjust as needed

const GET_COURSE_BY_SLUG = gql`
  query GetCourseBySlug($slug: String!) {
    course(slug: $slug) {
      id
      slug
      name
      code
      description
      recommendedDuration
      level
      courseType
      isActive
      department {
        id
        name
        code
      }
      presentation {
        id
        shortDescription
        totalHours
        studentCount
        averageRating
        certificateAvailable
        thumbnailUrl
        bannerUrl
        features {
          id
          featureText
          order
          isHighlighted
        }
        outcomes {
          id
          title
          description
          order
          skillLevel
        }
        testimonials {
          id
          studentName
          studentTitle
          testimonialText
          rating
          order
          isFeatured
          graduationDate
          profileImageUrl
        }
      }
    }
  }
`;

type CourseFeature = {
  id: number;
  featureText: string;
  order?: number | null;
  isHighlighted?: boolean | null;
};

type CourseOutcome = {
  id: number;
  title: string;
  description?: string | null;
  order?: number | null;
  skillLevel?: string | null;
};

type CourseTestimonial = {
  id: number;
  studentName: string;
  studentTitle: string;
  testimonialText: string;
  rating?: number | null;
  order?: number | null;
  isFeatured?: boolean | null;
  graduationDate?: string | null;
  profileImageUrl?: string | null;
};

type Presentation = {
  id?: number;
  shortDescription?: string | null;
  totalHours?: number | null;
  studentCount?: number | null;
  averageRating?: number | null;
  certificateAvailable?: boolean | null;
  thumbnailUrl?: string | null;
  bannerUrl?: string | null;
  features?: CourseFeature[] | null;
  outcomes?: CourseOutcome[] | null;
  testimonials?: CourseTestimonial[] | null;
};

type Department = {
  id?: number | null;
  name?: string | null;
  code?: string | null;
};

type Instructor = {
  name?: string | null;
  title?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
};

type Topic = {
  id: number;
  title: string;
  description?: string | null;
  order?: number | null;
  estimatedDuration?: number | null;
  topicType?: string | null;
  parentTopic?: { id: number; title: string } | null;
};

type Course = {
  id: number;
  slug?: string | null;
  name: string;
  code?: string | null;
  description?: string | null;
  recommendedDuration?: number | null;
  level?: number | null;
  courseType?: string | null;
  isActive?: boolean | null;
  department?: Department | null;
  presentation?: Presentation | null;
};

type QueryResult = {
  course?: Course | null;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const client = createApolloClientServer();
  try {
    const { data } = await client.query<QueryResult>({
      query: GET_COURSE_BY_SLUG,
      variables: { slug },
    });
    const course = data?.course;
    if (!course) {
      return { title: "Course not found — SMEClabs" };
    }
    return {
      title: `${course.name} — SMEClabs`,
      description: course.presentation?.shortDescription ?? course.description ?? "Course details",
    };
  } catch {
    return { title: "Course — SMEClabs" };
  }
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const client = createApolloClientServer();
  const { data } = await client.query<QueryResult>({
    query: GET_COURSE_BY_SLUG,
    variables: { slug: slug },
    fetchPolicy: "network-only",
  });

  const course = data?.course ?? null;
  if (!course) notFound();

  const presentation = course.presentation ?? ({} as Presentation);
  const instructor: Instructor = {};  // Fallback: Empty object since not in schema
  const topics: Topic[] = [];  // Fallback: Empty array since not in schema
  const features: CourseFeature[] = presentation.features ?? [];
  const outcomes: CourseOutcome[] = presentation.outcomes ?? [];
  const testimonials: CourseTestimonial[] = presentation.testimonials ?? [];

  const thumbnailSrc =
    presentation.thumbnailUrl ??
    presentation.bannerUrl ??
    `https://placehold.co/600x400/2563eb/ffffff?text=${encodeURIComponent(course.name)}`;

  return (
    <main>
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-base font-semibold uppercase tracking-wider text-[hsl(var(--primary))]">
              {course.department?.name ?? "General"}
            </span>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {course.name}
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
              {presentation.shortDescription ?? course.description ?? "Course overview not available."}
            </p>
          </div>

          <div className="mt-12 lg:grid lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-2 space-y-10">
              {/* Removed banner image */}

              <div>
                <h2 className="text-2xl font-bold tracking-tight">About This Course</h2>
                <p className="mt-4 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                  {presentation.shortDescription ?? course.description ?? "Full description not available."}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight">What You&apos;ll Learn</h2>
                <p className="mt-4 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                  This course covers the essential topics to move you from concept to real-world project
                  implementation. Explore modules and topics below.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight">Course Curriculum</h2>
                <div className="mt-6 space-y-4">
                  {topics.length > 0 ? (
                    topics.map((module) => (
                      <div key={module.id} className="rounded-lg border border-[hsl(var(--border))] bg-white dark:bg-[hsl(var(--surface-elev-1))] p-6 shadow-sm">
                        <h3 className="text-lg font-semibold">{module.title}</h3>
                        {module.description ? <p className="mt-2 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">{module.description}</p> : null}
                        <div className="mt-3 text-xs">
                          Estimated: {module.estimatedDuration ?? "—"} minutes
                          {module.topicType ? <span className="ml-3">• {module.topicType}</span> : null}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-lg border border-[hsl(var(--border))] bg-white dark:bg-[hsl(var(--surface-elev-1))] p-6 shadow-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                      Curriculum data isn&apos;t available from the API. To show modules & topics, expose the `topics`
                      relationship in your Graphene `CourseType` (or include a separate `courseTopics` query).
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight">Course Features</h2>
                <ul className="mt-4 space-y-3 list-disc pl-6">
                  {features.length > 0 ? (
                    features.map((feature) => (
                      <li key={feature.id} className={`text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] ${feature.isHighlighted ? "font-bold" : ""}`}>
                        {feature.featureText}
                      </li>
                    ))
                  ) : (
                    <p className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">No features available.</p>
                  )}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Course Outcomes</h2>
                <ul className="mt-4 space-y-3 list-disc pl-6">
                  {outcomes.length > 0 ? (
                    outcomes.map((outcome) => (
                      <li key={outcome.id}>
                        <span className="font-semibold">{outcome.title}</span>: {outcome.description}
                        <span className="ml-2 text-xs text-gray-500">({outcome.skillLevel})</span>
                      </li>
                    ))
                  ) : (
                    <p className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">No outcomes available.</p>
                  )}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Instructor</h2>
                <div className="mt-4 flex items-center gap-4 rounded-2xl bg-[hsl(var(--muted))] p-4">
                  <Image
                    className="h-16 w-16 rounded-full object-cover"
                    src={instructor.avatarUrl ?? `https://i.pravatar.cc/150?u=${encodeURIComponent(instructor.name ?? "instructor")}`}
                    alt={instructor.name ?? "Instructor"}
                    width={64}
                    height={64}
                    unoptimized
                  />
                  <div>
                    <h3 className="font-bold">{instructor.name ?? "TBA"}</h3>
                    <p className="text-sm text-[hsl(var(--primary))]">{instructor.title ?? ""}</p>
                    <p className="mt-1 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                      {instructor.bio ?? "Instructor details will be available soon."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 lg:mt-0">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-3xl border border-[hsl(var(--border))] bg-white/70 dark:bg-[hsl(var(--surface-elev-1))/40] overflow-hidden">
                  <Image
                    src={thumbnailSrc}
                    alt={course.name}
                    width={600}
                    height={400}
                    className="h-48 w-full object-cover"
                    unoptimized
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      {/* Fixed: Assuming this is meant to be a price, not hours/duration. Adjust if it's a bug. */}
                      <p className="text-2xl font-bold">₹{Number(5000).toLocaleString('en-IN')} {/* Replace 5000 with actual price field */}</p>
                      <p className="text-sm text-gray-500 line-through">₹{Number(10000).toLocaleString('en-IN')} {/* Replace with actual original price */}</p>
                    </div>

                    <Link
                      href="/#contact"
                      className="mt-6 w-full text-center inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] px-4 py-3 font-medium text-white shadow-[var(--shadow)] hover:opacity-95 transition"
                    >
                      Enroll Now
                    </Link>

                    <ul className="mt-6 space-y-3 text-sm text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))]">
                      <li className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span><strong>Duration:</strong> {presentation.totalHours ?? course.recommendedDuration ?? "—"} hours</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                        </svg>
                        <span><strong>Level:</strong> {course.level ?? "—"}</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                        <span><strong>Certificate:</strong> {presentation.certificateAvailable ? "Yes" : "No"}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl border p-4">
                  <h4 className="font-semibold">Department</h4>
                  <p className="text-sm mt-2">{course.department?.name ?? "General"}</p>
                  <p className="text-xs text-[hsl(var(--charcoal))] mt-2">{course.department?.code ?? ""}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight text-center">Testimonials</h2>
            <div className="mt-6 flex overflow-x-auto space-x-6 pb-4 snap-x snap-mandatory">
              {testimonials.length > 0 ? (
                testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="min-w-[300px] flex-shrink-0 snap-center rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-[hsl(var(--surface-elev-1))] p-6 shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src={testimonial.profileImageUrl ?? `https://i.pravatar.cc/150?u=${encodeURIComponent(testimonial.studentName)}`}
                        alt={testimonial.studentName}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full object-cover"
                        unoptimized
                      />
                      <div>
                        <h3 className="font-semibold">{testimonial.studentName}</h3>
                        <p className="text-sm text-gray-500">{testimonial.studentTitle}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] italic">&ldquo;{testimonial.testimonialText}&rdquo;</p>
                    <div className="mt-4 flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          className={`h-5 w-5 ${i < (testimonial.rating ?? 0) ? "text-yellow-400" : "text-gray-300"}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    {testimonial.graduationDate && <div className="mt-2 text-xs text-gray-500">Graduated: {testimonial.graduationDate}</div>}
                  </div>
                ))
              ) : (
                <p className="text-[hsl(var(--charcoal))] dark:text-[hsl(var(--muted-foreground))] w-full text-center">No testimonials available.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}