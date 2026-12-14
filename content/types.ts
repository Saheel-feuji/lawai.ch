import type { ContactQuery, CoursesQuery, HomeQuery, SiteQuery } from "@/tina/__generated__/types";

/*
 * Content types come from the admin schema (tina/config.ts → tina/__generated__).
 * Every field can be empty while the client is editing, so components must cope with null.
 */

export type HomeData = HomeQuery["home"];
export type CoursesData = CoursesQuery["courses"];
export type ContactData = ContactQuery["contact"];
export type SiteData = SiteQuery["site"];
export type { ContactQuery, CoursesQuery, HomeQuery, SiteQuery };

/** What a page hands to Tina's useTina(): outside the admin it is just the data. */
export type TinaProps<T> = { query: string; variables: { relativePath: string }; data: T };

export type Photo = { src?: string | null; focus?: string | null; alt?: string | null } | null | undefined;
export type ResolvedImage = { src: string; alt: string; position?: string };
/** `src` is null when no logo is uploaded – render `label` as a text wordmark instead. */
export type ResolvedLogo = { src: string | null; alt: string; label: string };

/** A photo from the admin, ready for <Image>. `null` when no photo is chosen. */
export function resolvePhoto(photo: Photo, defaultAlt: string): ResolvedImage | null {
  if (!photo?.src) return null;
  return { src: photo.src, alt: photo.alt?.trim() || defaultAlt, position: photo.focus || undefined };
}

/** List entries without the empty slots Tina may send while an entry is being added. */
export function compact<T>(list: readonly (T | null | undefined)[] | null | undefined): T[] {
  return (list ?? []).filter((item): item is T => item != null);
}

/** Text lines with their original position (needed to link each line to its admin field). */
export function lines(list: readonly (string | null | undefined)[] | null | undefined) {
  return (list ?? [])
    .map((text, index) => ({ text: text?.trim() ?? "", index }))
    .filter((line) => line.text);
}

/** "+41 79 255 58 65" → "tel:+41792555865" */
export function phoneHref(phone: string | null | undefined) {
  return `tel:${(phone ?? "").replace(/[^\d+]/g, "")}`;
}
