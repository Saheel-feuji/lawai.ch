import { site } from "@/content/site";

/** Shown instead of the whole site while `maintenance` is true in content/site.ts. */
export function Maintenance({ logo }: { logo: string }) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-ink px-6 text-center text-cream">
      <img src={logo} alt="la wai Pilates" className="size-24 rounded-full lg:size-28" />
      <h1 className="mt-14 max-w-[16ch] text-display">Unsere Webseite wird gerade überarbeitet</h1>
      <p className="mt-8 max-w-[34rem] text-lead text-cream/70">
        Wir sind bald mit einem neuen Auftritt zurück. Bei Fragen erreichst du mich jederzeit:
      </p>
      <p className="mt-6 text-lead">
        <a href={site.phone.href} className="transition-colors hover:text-rose">
          {site.phone.display}
        </a>
        {" | "}
        <a href={`mailto:${site.email}`} className="transition-colors hover:text-rose">
          {site.email}
        </a>
      </p>
      <a href={site.instagram} target="_blank" rel="noopener" className="mt-10 text-sm text-cream/55 underline underline-offset-4 hover:text-cream">
        Instagram
      </a>
    </main>
  );
}
