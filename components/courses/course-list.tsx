"use client";

import { ArrowUpRight } from "@/components/icons";
import { PreviewImage, useHoverPreview } from "@/components/hover-preview";
import type { ResolvedImage, ResolvedLogo } from "@/content/types";

export type CourseItem = {
  title: string;
  schedule: string;
  venue: string;
  address: string;
  note: string;
  partnerUrl: string;
  logo: ResolvedLogo;
  image: ResolvedImage | null;
  /** Click-to-edit markers for the admin preview */
  fields: Partial<Record<"item" | "title" | "schedule" | "venue" | "note" | "partner", string>>;
};

type CourseListProps = {
  courses: CourseItem[];
  cta: string;
  ctaField?: string;
  ctaHref: string;
};

export function CourseList({ courses, cta, ctaField, ctaHref }: CourseListProps) {
  const { active, setActive, warm, onPointerMove, x, y } = useHoverPreview();

  return (
    <>
      <div
        className="border-t border-[var(--line)]"
        onPointerMove={onPointerMove}
        onPointerLeave={() => setActive(null)}
      >
        {courses.map((course, index) => {
          const hasPartner = Boolean(course.logo.src || course.logo.label);
          const PartnerTag = course.partnerUrl ? "a" : "div";

          return (
            <article
              key={index}
              data-tina-field={course.fields.item}
              onPointerEnter={() => setActive(index)}
              className="group relative grid gap-y-10 border-b border-[var(--line)] py-14 lg:grid-cols-12 lg:gap-x-10 lg:py-20"
            >
              <h2
                data-tina-field={course.fields.title}
                className="min-w-0 text-feature transition-transform duration-700 ease-[var(--ease-expo)] lg:col-span-6 lg:group-hover:translate-x-5"
              >
                {course.title}
              </h2>

              <div className="min-w-0 lg:col-span-5 lg:col-start-8">
                {course.schedule && (
                  <p data-tina-field={course.fields.schedule} className="text-lead">
                    {course.schedule}
                  </p>
                )}
                {(course.venue || course.address) && (
                  <p data-tina-field={course.fields.venue} className="mt-3 text-[var(--muted)]">
                    {course.venue && <strong className="font-medium text-[var(--fg)]">{course.venue}</strong>}
                    {course.venue && course.address && " | "}
                    {course.address}
                  </p>
                )}
                {course.note && (
                  <p data-tina-field={course.fields.note} className="mt-3 text-[var(--muted)]">
                    {course.note}
                  </p>
                )}

                <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
                  {cta && (
                    <a
                      href={ctaHref}
                      data-tina-field={ctaField}
                      className="group/cta relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full border border-current/30 px-7 py-3 transition-colors duration-500 hover:border-rose hover:text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 translate-y-[101%] rounded-full bg-rose transition-transform duration-500 ease-[var(--ease-expo)] group-hover/cta:translate-y-0"
                      />
                      <span className="relative">{cta}</span>
                      <ArrowUpRight className="relative size-4 shrink-0 transition-transform duration-500 group-hover/cta:rotate-45" />
                    </a>
                  )}
                  {hasPartner && (
                    <PartnerTag
                      {...(course.partnerUrl && { href: course.partnerUrl, target: "_blank", rel: "noopener" })}
                      data-tina-field={course.fields.partner}
                      className="grid h-32 w-44 place-items-center rounded-2xl bg-white p-4 transition-transform duration-700 ease-[var(--ease-expo)] hover:scale-[1.04] lg:h-36 lg:w-52"
                    >
                      {course.logo.src ? (
                        <img
                          src={course.logo.src}
                          alt={course.logo.alt}
                          loading="lazy"
                          decoding="async"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <span className="text-center text-lg leading-tight break-words text-ink">{course.logo.label}</span>
                      )}
                    </PartnerTag>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <PreviewImage images={courses.map((course) => course.image)} active={active} warm={warm} x={x} y={y} />
    </>
  );
}
