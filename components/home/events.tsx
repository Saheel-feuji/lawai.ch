import { RevealImage } from "@/components/reveal";
import { compact, resolvePhoto, type HomeData } from "@/content/types";
import { optimizedSrc } from "@/lib/image-loader";
import { editable } from "@/lib/tina";

export function Events({ events, photoAlt }: { events: NonNullable<HomeData["events"]>; photoAlt: string }) {
  const image = resolvePhoto(events.photo, photoAlt);
  const partners = compact(events.partners).filter((partner) => partner.name || partner.logo);

  return (
    <section data-section-theme="dark" className="relative py-[18vh]">
      <div className="container-x grid gap-y-20 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-7">
          {partners.length > 0 && (
            <div className="mb-16 flex flex-wrap gap-4 lg:gap-6" data-tina-field={editable(events, "partners")}>
              {partners.map((partner, index) => (
                <div
                  key={index}
                  data-tina-field={editable(partner)}
                  className="grid size-28 place-items-center rounded-full bg-cream p-6 transition-transform duration-700 ease-[var(--ease-expo)] hover:-rotate-6 lg:size-40 lg:p-8"
                >
                  {partner.logo ? (
                    <img
                      src={optimizedSrc(partner.logo, 320) ?? partner.logo}
                      alt={partner.name ?? ""}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-auto object-contain"
                    />
                  ) : (
                    <span className="text-center text-sm leading-tight break-words text-ink lg:text-base">
                      {partner.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {events.text && (
            <p data-tina-field={editable(events, "text")} className="text-statement">
              {events.text}
            </p>
          )}
          {events.references && (
            <p data-tina-field={editable(events, "references")} className="mt-14 max-w-[38rem] text-lead text-[var(--muted)]">
              {events.references}
            </p>
          )}
        </div>

        <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <RevealImage
            image={image}
            field={editable(events, "photo")}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="aspect-[3/4]"
          />
        </div>
      </div>
    </section>
  );
}
