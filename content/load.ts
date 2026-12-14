import contact from "./data/contact.json";
import courses from "./data/courses.json";
import homeJson from "./data/home.json";
import siteJson from "./data/site.json";
import type { ContactQuery, CoursesQuery, HomeQuery, LiveContent, SiteData, SiteQuery } from "./types";

/*
 * Server side: reads the content files at build time.
 * On the public site the pages simply render this data; inside the admin (/admin)
 * lib/live.tsx swaps in the live values while the client types.
 */

const live = <T,>(doc: LiveContent<T>["doc"], data: unknown): LiveContent<T> => ({ doc, data: data as T });

export const homeContent = live<HomeQuery>("home", { home: homeJson });
export const coursesContent = live<CoursesQuery>("courses", { courses });
export const contactContent = live<ContactQuery>("contact", { contact });
export const siteContent = live<SiteQuery>("site", { site: siteJson });

/** Build-time values: page titles, Google description, defaults. */
export const site = siteJson as unknown as SiteData;
export const home = homeContent.data.home;
export const photoAlt = site.photoAlt || "la wai Pilates";
export const SITE_URL = "https://lawai.ch";
export const DEFAULT_LOGO = "/icon.png";
