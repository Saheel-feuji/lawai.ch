import type { Metadata } from "next";
import { ContactView } from "@/components/contact/contact-view";
import { contactProps, photoAlt, site } from "@/content/load";

export const metadata: Metadata = {
  title: { absolute: site.seo?.contactTitle || "Kontakt – la wai | Pilates" },
  alternates: { canonical: "/kontakt/" },
};

export default function ContactPage() {
  return <ContactView {...contactProps} photoAlt={photoAlt} email={site.email ?? ""} />;
}
