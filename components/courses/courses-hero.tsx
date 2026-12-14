"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SplitText } from "@/components/reveal";
import type { ResolvedImage } from "@/content/types";

type CoursesHeroProps = {
  image: ResolvedImage | null;
  title: string;
  imageField?: string;
  titleField?: string;
};

export function CoursesHero({ image, title, imageField, titleField }: CoursesHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.22]);

  return (
    <section
      ref={ref}
      data-section-theme="dark"
      className="relative h-svh min-h-[620px] overflow-hidden bg-ink text-cream"
    >
      <motion.div data-tina-field={imageField} className="absolute inset-0 bg-ink-2" style={{ y, scale }}>
        {image && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="photo-bw object-cover"
          style={image.position ? { objectPosition: image.position } : undefined}
        />
        )}
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/25" />

      <div data-tina-field={titleField} className="container-x relative flex h-full flex-col justify-end pb-[11vh]">
        <SplitText
          text={title}
          delay={0.25}
          className="max-w-[16ch] text-display lg:text-[clamp(3.25rem,1.4rem+4.6vw,8.25rem)]"
        />
      </div>
    </section>
  );
}
