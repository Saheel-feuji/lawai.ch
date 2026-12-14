import { compact, resolvePhoto, type HomeData } from "@/content/types";
import { editable } from "@/lib/tina";
import { HorizontalTrack } from "./horizontal-track";

export function Principles({
  principles,
  photoAlt,
}: {
  principles: NonNullable<HomeData["principles"]>;
  photoAlt: string;
}) {
  const items = compact(principles.items);

  return (
    <section id="prinzipien" data-section-theme="dark" className="relative pt-[18vh] pb-[8vh]">
      {principles.intro && (
        <div className="container-x">
          <p data-tina-field={editable(principles, "intro")} className="max-w-[62rem] text-statement">
            {principles.intro}
          </p>
        </div>
      )}
      {items.length > 0 && (
        <HorizontalTrack
          items={items.map((item) => ({
            title: item.title ?? "",
            text: item.text ?? "",
            field: editable(item),
            titleField: editable(item, "title"),
            textField: editable(item, "text"),
            photoField: editable(item, "photo"),
            image: resolvePhoto(item.photo, photoAlt),
          }))}
        />
      )}
    </section>
  );
}
