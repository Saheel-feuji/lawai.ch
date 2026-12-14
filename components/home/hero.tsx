"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import type { ResolvedImage } from "@/content/types";
import { cn } from "@/lib/cn";
import { useIntroDone } from "@/lib/intro";

const easeExpo = [0.16, 1, 0.3, 1] as const;

/**
 * "Stärke beginnt in der Mitte": the photo grows out of a circle in the centre
 * while the quote lights up word by word as you scroll.
 */
type HeroProps = {
  image: ResolvedImage | null;
  quote: string;
  /** Click-to-edit markers for the admin preview */
  imageField?: string;
  quoteField?: string;
};

export function Hero({ image, quote, imageField, quoteField }: HeroProps) {
  const trackRef = useRef<HTMLElement>(null);
  const introDone = useIntroDone();
  const intro = useMotionValue(0);

  useEffect(() => {
    if (!introDone) return;
    const controls = animate(intro, 1, { duration: 1.8, ease: easeExpo });
    return () => controls.stop();
  }, [introDone, intro]);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const scrollRadius = useTransform(scrollYProgress, [0, 0.72], [23, 142]);
  const radius = useTransform(() => scrollRadius.get() * intro.get());
  const clipPath = useMotionTemplate`circle(${radius}vmin at 50% 50%)`;
  const imageScale = useTransform(scrollYProgress, [0, 0.72], [1.28, 1]);
  const shade = useTransform(scrollYProgress, [0, 0.72], [0.32, 0.56]);

  const trimmed = quote.trim().replace(/^[“"„]+|[”"“]+$/g, "");
  const text = trimmed ? `“${trimmed}”` : "";
  const words = text ? text.split(/\s+/) : [];
  // Longer quotes get a smaller size so they always fit on one screen, also on phones.
  const size = words.length > 45 ? "small" : words.length > 28 ? "medium" : "large";
  const start = 0.03;
  const step = (0.68 - start) / words.length;

  return (
    <section
      ref={trackRef}
      data-section-theme="dark"
      aria-labelledby="hero-title"
      className="hero-track relative h-[250svh] bg-ink text-cream"
    >
      <div className="hero-stage sticky top-0 h-svh overflow-hidden">
        <motion.div data-tina-field={imageField} className="hero-circle absolute inset-0 bg-ink-2" style={{ clipPath }}>
          {image && (
          <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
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
          </motion.div>
          )}
          <motion.div aria-hidden="true" className="absolute inset-0 bg-ink" style={{ opacity: shade }} />
        </motion.div>

        <div className="container-x relative z-10 flex h-full items-center justify-center">
          <h1
            id="hero-title"
            data-tina-field={quoteField}
            className={cn(
              "text-center text-display",
              size === "large" && "max-w-[21ch]",
              size === "medium" && "max-w-[28ch] text-[clamp(1.9rem,1rem+3.2vw,4.6rem)]",
              size === "small" && "max-w-[38ch] text-[clamp(1.6rem,0.9rem+2.2vw,3.4rem)]",
            )}
          >
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
              {words.map((word, index) => (
                <Fragment key={index}>
                  <span className="-mt-[0.12em] -mb-[0.1em] inline-block overflow-hidden pt-[0.12em] pb-[0.1em] align-top">
                    <motion.span
                      className="inline-block"
                      initial={{ y: "115%" }}
                      animate={introDone ? { y: "0%" } : undefined}
                      transition={{ duration: 1.25, ease: easeExpo, delay: 0.35 + index * 0.028 }}
                    >
                      <HeroWord progress={scrollYProgress} range={[start + index * step, start + (index + 1) * step]}>
                        {word}
                      </HeroWord>
                    </motion.span>
                  </span>
                  {index < words.length - 1 && " "}
                </Fragment>
              ))}
            </span>
          </h1>
        </div>

        <motion.div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 h-16 w-px -translate-x-1/2 overflow-hidden bg-cream/20"
          initial={{ opacity: 0 }}
          animate={introDone ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <span className="scroll-hint absolute inset-0 block text-cream" />
        </motion.div>
      </div>
    </section>
  );
}

function HeroWord({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: ReactNode;
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span className="hero-word" style={{ opacity }}>
      {children}
    </motion.span>
  );
}
