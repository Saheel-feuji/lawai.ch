import type { Metadata } from "next";
import { CoursesView } from "@/components/courses/courses-view";
import { coursesProps, photoAlt, site } from "@/content/load";

export const metadata: Metadata = {
  title: { absolute: site.seo?.coursesTitle || "Kurse – la wai | Pilates" },
  alternates: { canonical: "/kurse/" },
};

export default function CoursesPage() {
  return <CoursesView {...coursesProps} photoAlt={photoAlt} email={site.email ?? ""} />;
}
