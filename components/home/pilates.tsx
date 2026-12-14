import { FadeUp, RevealImage } from "@/components/reveal";
import { compact, resolvePhoto, type HomeData } from "@/content/types";
import { editable } from "@/lib/tina";
import { FeatureList } from "./feature-list";

export function WhatIsPilates({ pilates, photoAlt }: { pilates: NonNullable<HomeData["pilates"]>; photoAlt: string }) {
  const wide = resolvePhoto(pilates.widePhoto, photoAlt);
  const detail = resolvePhoto(pilates.smallPhoto, photoAlt);
  const features = compact(pilates.features);

  return (
    <section id="pilates" data-section-theme="light" className="relative py-[18vh]">
      <div className="container-x">
        {pilates.title && (
          <FadeUp>
            <h2 data-tina-field={editable(pilates, "title")} className="max-w-[12ch] text-mega">
              {pilates.title}
            </h2>
          </FadeUp>
        )}

        <div className="mt-[12vh] grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          {detail && (
            <div className="hidden lg:col-span-3 lg:block">
              <RevealImage
                image={detail}
                field={editable(pilates, "smallPhoto")}
                sizes="22vw"
                className="aspect-[3/4]"
              />
            </div>
          )}
          {pilates.intro && (
            <div className="lg:col-span-8 lg:col-start-5">
              <p data-tina-field={editable(pilates, "intro")} className="text-statement">
                {pilates.intro}
              </p>
            </div>
          )}
        </div>
      </div>

      {wide && (
        <RevealImage
          image={wide}
          field={editable(pilates, "widePhoto")}
          sizes="100vw"
          parallax={12}
          className="mt-[16vh] h-[62svh] w-full lg:h-[78svh]"
        />
      )}

      {(pilates.featuresTitle || features.length > 0) && (
        <div className="container-x mt-[16vh]">
          {pilates.featuresTitle && (
            <h3 data-tina-field={editable(pilates, "featuresTitle")} className="max-w-[15ch] text-display">
              {pilates.featuresTitle}
            </h3>
          )}
          {features.length > 0 && (
            <FeatureList
              features={features.map((feature) => ({
                title: feature.title ?? "",
                text: feature.text ?? "",
                field: editable(feature),
                titleField: editable(feature, "title"),
                textField: editable(feature, "text"),
              }))}
              images={features.map((feature) => resolvePhoto(feature.photo, photoAlt))}
            />
          )}
        </div>
      )}
    </section>
  );
}
