"use client";

import { resolvePhoto, type HomeData, type HomeQuery, type LiveContent } from "@/content/types";
import { Live } from "@/lib/live";
import { editable } from "@/lib/tina";
import { About } from "./about";
import { ContactCta } from "./contact-cta";
import { Events } from "./events";
import { Hero } from "./hero";
import { WhatIsPilates } from "./pilates";
import { Principles } from "./principles";

/** The home page. Inside the admin preview the content updates live while typing. */
export function HomeView({ content, photoAlt }: { content: LiveContent<HomeQuery>; photoAlt: string }) {
  return <Live content={content}>{({ home }) => <HomeSections home={home} photoAlt={photoAlt} />}</Live>;
}

function HomeSections({ home, photoAlt }: { home: HomeData; photoAlt: string }) {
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
