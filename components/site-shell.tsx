"use client";

import type { ReactNode } from "react";
import type { LiveContent, SiteData, SiteQuery } from "@/content/types";
import { optimizedSrc } from "@/lib/image-loader";
import { Live } from "@/lib/live";
import { Cursor } from "./cursor";
import { Maintenance } from "./maintenance";
import { Preloader } from "./preloader";
import { Providers } from "./providers";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type SiteShellProps = { content: LiveContent<SiteQuery>; fallbackLogo: string; children: ReactNode };

/**
 * Header, footer and the maintenance switch, fed by «Allgemein» in the admin.
 * Inside the admin preview they update live while typing.
 */
export function SiteShell({ content, fallbackLogo, children }: SiteShellProps) {
  return (
    <Live content={content}>
      {({ site }) => (
        <Shell site={site} fallbackLogo={fallbackLogo}>
          {children}
        </Shell>
      )}
    </Live>
  );
}

function Shell({ site, fallbackLogo, children }: { site: SiteData; fallbackLogo: string; children: ReactNode }) {  const source = site.logo || fallbackLogo;
  // Shown at most ~180 px wide (preloader); 320 px stays sharp on retina screens.
  const logo = optimizedSrc(source, 320) ?? source;

  if (site.maintenance) return <Maintenance site={site} logo={logo} />;

  return (
    <Providers>
      <Preloader logo={logo} />
      <Cursor />
      <SiteHeader site={site} logo={logo} />
      <main id="main">{children}</main>
      <SiteFooter site={site} logo={logo} />
    </Providers>
  );
}
