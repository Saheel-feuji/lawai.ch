"use client";

import { useTina } from "tinacms/dist/react";
import { resolvePhoto, type HomeQuery, type TinaProps } from "@/content/types";
import { editable } from "@/lib/tina";
import { About } from "./about";
import { ContactCta } from "./contact-cta";
import { Events } from "./events";
import { Hero } from "./hero";
import { WhatIsPilates } from "./pilates";
import { Principles } from "./principles";

/** The home page. Inside the admin, useTina() feeds in the live values while typing. */
export function HomeView({ photoAlt, ...props }: TinaProps<HomeQuery> & { photoAlt: string }) {
  const { home } = useTina(props).data;

  return (
    <>
      <Hero
        image={resolvePhoto(home.hero?.photo, photoAlt)}
        imageField={editable(home.hero, "photo")}
        quote={home.hero?.quote ?? ""}
        quoteField={editable(home.hero, "quote")}
      />
      {home.about && <About about={home.about} photoAlt={photoAlt} />}
      {home.events && <Events events={home.events} photoAlt={photoAlt} />}
      {home.pilates && <WhatIsPilates pilates={home.pilates} photoAlt={photoAlt} />}
      {home.principles && <Principles principles={home.principles} photoAlt={photoAlt} />}
      {home.contactButton && <ContactCta label={home.contactButton} field={editable(home, "contactButton")} />}
    </>
  );
}
