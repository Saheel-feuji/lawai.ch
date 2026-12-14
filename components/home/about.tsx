import { FadeUp, RevealImage } from "@/components/reveal";
import { lines, resolvePhoto, type HomeData } from "@/content/types";
import { editable } from "@/lib/tina";

export function About({ about, photoAlt }: { about: NonNullable<HomeData["about"]>; photoAlt: string }) {
  const portrait = resolvePhoto(about.photo, photoAlt);
  // The first paragraph is large; any further ones sit below in two columns.
  const [first, ...rest] = lines(about.paragraphs);

  return (
    <section id="ueber-mich" data-section-theme="light" className="relative py-[18vh]">
      <div className="container-x">
        {about.title && (
          <FadeUp>
            <h2 data-tina-field={editable(about, "title")} className="text-mega">
              {about.title}
            </h2>
          </FadeUp>
        )}

        <div className="mt-[12vh] grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <RevealImage
                image={portrait}
                field={editable(about, "photo")}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-[8vh]">
            {about.greeting && (
              <h3 data-tina-field={editable(about, "greeting")} className="mb-12 text-display italic">
                {about.greeting}
              </h3>
            )}
            {first && (
              <p data-tina-field={editable(about, "paragraphs", first.index)} className="text-statement">
                {first.text}
              </p>
            )}

            {rest.length > 0 && (
              <div className="mt-16 grid gap-8 text-lead text-[var(--muted)] sm:grid-cols-2">
                {rest.map((paragraph) => (
                  <p key={paragraph.index} data-tina-field={editable(about, "paragraphs", paragraph.index)}>
                    {paragraph.text}
                  </p>
                ))}
              </div>
            )}

            {about.goal && (
              <div className="mt-24 border-t border-[var(--line)] pt-12">
                <p data-tina-field={editable(about, "goal")} className="text-display">
                  {about.goal}
                </p>
              </div>
            )}
            {about.closing && (
              <p data-tina-field={editable(about, "closing")} className="mt-12 max-w-[34rem] text-lead">
                {about.closing}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
