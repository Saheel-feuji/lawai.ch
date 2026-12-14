"use client";

import { useTina } from "tinacms/dist/react";
import { compact, resolvePhoto, type CoursesQuery, type TinaProps } from "@/content/types";
import { editable } from "@/lib/tina";
import { CourseList } from "./course-list";
import { CoursesHero } from "./courses-hero";

type CoursesViewProps = TinaProps<CoursesQuery> & { photoAlt: string; email: string };

/** The Kurse page. Inside the admin, useTina() feeds in the live values while typing. */
export function CoursesView({ photoAlt, email, ...props }: CoursesViewProps) {
  const { courses: page } = useTina(props).data;
  const courses = compact(page.courses);

  return (
    <>
      <CoursesHero
        image={resolvePhoto(page.hero?.photo, photoAlt)}
        imageField={editable(page.hero, "photo")}
        title={page.hero?.title ?? ""}
        titleField={editable(page.hero, "title")}
      />
      <section data-section-theme="light" className="relative py-[16vh]">
        <div className="container-x">
          <CourseList
            courses={courses.map((course) => ({
              title: course.title ?? "",
              schedule: course.schedule ?? "",
              venue: course.venue ?? "",
              address: course.address ?? "",
              note: course.note ?? "",
              partnerUrl: course.partnerUrl ?? "",
              logo: {
                src: course.partnerLogo || null,
                alt: course.partnerName || course.venue || "",
                label: course.partnerName || course.venue || "",
              },
              image: resolvePhoto(course.photo, photoAlt),
              fields: {
                item: editable(course),
                title: editable(course, "title"),
                schedule: editable(course, "schedule"),
                venue: editable(course, "venue"),
                note: editable(course, "note"),
                partner: editable(course, "partnerLogo"),
              },
            }))}
            cta={page.buttonText ?? ""}
            ctaField={editable(page, "buttonText")}
            ctaHref={page.buttonLink?.trim() || `mailto:${email}`}
          />
        </div>
      </section>
    </>
  );
}
