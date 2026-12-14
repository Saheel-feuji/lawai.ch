import {
  ContactDocument,
  CoursesDocument,
  HomeDocument,
  SiteDocument,
} from "@/tina/__generated__/types";
import contact from "./data/contact.json";
import courses from "./data/courses.json";
import homeJson from "./data/home.json";
import siteJson from "./data/site.json";
import type { ContactQuery, CoursesQuery, HomeQuery, SiteData, SiteQuery, TinaProps } from "./types";

/*
 * Server side: reads the content files at build time and prepares them for useTina().
 * On the public site the pages simply render this data; inside the admin (/admin)
 * Tina swaps in the live values while the client types.
 */

function tinaProps<T>(query: string, file: string, data: unknown): TinaProps<T> {
  return { query, variables: { relativePath: file }, data: data as T };
}

export const homeProps = tinaProps<HomeQuery>(HomeDocument, "home.json", { home: homeJson });
export const coursesProps = tinaProps<CoursesQuery>(CoursesDocument, "courses.json", { courses });
export const contactProps = tinaProps<ContactQuery>(ContactDocument, "contact.json", { contact });
export const siteProps = tinaProps<SiteQuery>(SiteDocument, "site.json", { site: siteJson });

/** Build-time values: page titles, Google description, defaults. */
export const site = siteJson as unknown as SiteData;
export const home = homeProps.data.home;
export const photoAlt = site.photoAlt || "la wai Pilates";
export const SITE_URL = "https://lawai.ch";
export const DEFAULT_LOGO = "/icon.png";
