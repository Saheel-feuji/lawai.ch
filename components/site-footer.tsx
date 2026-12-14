import { phoneHref, type SiteData } from "@/content/types";
import { BRAND_NAME } from "@/lib/constants";
import { editable } from "@/lib/tina";
import { InstagramIcon } from "./icons";
import { Magnetic } from "./magnetic";

export function SiteFooter({ site, logo }: { site: SiteData; logo: string }) {
  const year = new Date().getFullYear();
  const footer = site.footer;

  return (
    <footer data-section-theme="dark" className="relative overflow-hidden bg-ink text-cream">
      <div className="container-x pt-[18vh] pb-8">
        <div className="grid gap-y-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <img
              src={logo}
              alt={BRAND_NAME}
              data-tina-field={editable(site, "logo")}
              className="size-20 rounded-full lg:size-24"
            />
            {footer?.tagline && (
              <p data-tina-field={editable(footer, "tagline")} className="mt-14 max-w-[17ch] text-display">
                {footer.tagline}
              </p>
            )}
            <p className="mt-12 flex flex-wrap gap-x-3 text-lead text-cream/70">
              {site.phone && (
                <a
                  href={phoneHref(site.phone)}
                  data-tina-field={editable(site, "phone")}
                  className="transition-colors duration-300 hover:text-rose"
                >
                  {site.phone}
                </a>
              )}
              {site.phone && site.email && <span aria-hidden="true">|</span>}
              {site.email && (
                <a
                  href={`mailto:${site.email}`}
                  data-tina-field={editable(site, "email")}
                  className="break-all transition-colors duration-300 hover:text-rose"
                >
                  {site.email}
                </a>
              )}
            </p>
          </div>

          {site.instagram && (
          <div className="lg:col-span-3 lg:justify-self-end">
            <Magnetic strength={0.4}>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener"
                aria-label="Instagram"
                className="grid size-24 place-items-center rounded-full border border-cream/25 transition-colors duration-500 hover:border-rose hover:bg-rose hover:text-ink lg:size-32"
              >
                <InstagramIcon className="size-7" />
              </a>
            </Magnetic>
          </div>
          )}
        </div>

        <p className="mt-[14vh] border-t border-cream/15 pt-6 text-sm text-cream/55">
          © {year} <span data-tina-field={editable(footer, "copyright")}>{footer?.copyright}</span>{" "}
          <span data-tina-field={editable(footer, "creditName")} className="text-cream/45">
            {footer?.creditPrefix}{" "}
            <a
              href={footer?.creditUrl ?? undefined}
              target="_blank"
              rel="noopener"
              className="underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              {footer?.creditName}
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
