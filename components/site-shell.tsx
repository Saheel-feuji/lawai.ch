"use client";

import type { ReactNode } from "react";
import { useTina } from "tinacms/dist/react";
import type { SiteQuery, TinaProps } from "@/content/types";
import { Cursor } from "./cursor";
import { Maintenance } from "./maintenance";
import { Preloader } from "./preloader";
import { Providers } from "./providers";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type SiteShellProps = TinaProps<SiteQuery> & { fallbackLogo: string; children: ReactNode };

/**
 * Header, footer and the maintenance switch, fed by «Allgemein» in the admin.
 * Inside the admin, useTina() updates them live while typing.
 */
export function SiteShell({ fallbackLogo, children, ...props }: SiteShellProps) {
  const { site } = useTina(props).data;
  const logo = site.logo || fallbackLogo;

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
