"use client";

import type { ReactNode } from "react";
import { useTina } from "tinacms/dist/react";
import {
  ContactDocument,
  CoursesDocument,
  HomeDocument,
  SiteDocument,
} from "@/tina/__generated__/types";
import type { LiveContent } from "@/content/types";

/** Loaded only inside the admin preview (see lib/live.tsx). */

const queries: Record<LiveContent<unknown>["doc"], string> = {
  home: HomeDocument,
  courses: CoursesDocument,
  contact: ContactDocument,
  site: SiteDocument,
};

export default function LiveTina({
  content,
  render,
}: {
  content: LiveContent<unknown>;
  render: (data: unknown) => ReactNode;
}) {
  const { data } = useTina({
    query: queries[content.doc],
    variables: { relativePath: `${content.doc}.json` },
    data: content.data as object,
  });
  return render(data);
}
