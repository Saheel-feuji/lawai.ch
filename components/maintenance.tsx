import { BRAND_NAME } from "@/lib/constants";
import { phoneHref, type SiteData } from "@/content/types";
import { editable } from "@/lib/tina";

/** Shown instead of the whole site while «Wartungsseite anzeigen» is on in the admin. */
export function Maintenance({ site, logo }: { site: SiteData; logo: string }) {
  const page = site.maintenancePage;

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-ink px-6 text-center text-cream">
      <img src={logo} alt={BRAND_NAME} data-tina-field={editable(site, "logo")} className="size-24 rounded-full lg:size-28" />
      {page?.title && (
        <h1 data-tina-field={editable(page, "title")} className="mt-14 max-w-[16ch] text-display">
          {page.title}
        </h1>
      )}
      {page?.text && (
        <p data-tina-field={editable(page, "text")} className="mt-8 max-w-[34rem] text-lead text-cream/70">
          {page.text}
        </p>
      )}
      <p className="mt-6 flex flex-wrap justify-center gap-x-3 text-lead">
        {site.phone && (
          <a href={phoneHref(site.phone)} data-tina-field={editable(site, "phone")} className="transition-colors hover:text-rose">
            {site.phone}
          </a>
        )}
        {site.phone && site.email && <span aria-hidden="true">|</span>}
        {site.email && (
          <a href={`mailto:${site.email}`} data-tina-field={editable(site, "email")} className="break-all transition-colors hover:text-rose">
            {site.email}
          </a>
        )}
      </p>
      {site.instagram && (
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener"
          className="mt-10 text-sm text-cream/55 underline underline-offset-4 hover:text-cream"
        >
          Instagram
        </a>
      )}
    </main>
  );
}
