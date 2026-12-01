"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { domAnimation, LazyMotion, m } from "motion/react";
import { useEffect, useState, type KeyboardEvent } from "react";

import { HighlightedText } from "@/components/shared/highlighted-text";
import { Eyebrow } from "@/components/ui/eyebrow";
import { heroCarouselContent as t } from "@/data/pages/home";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/cn";
import type { HeroSlide } from "@/types/content";

const EASE = [0.22, 1, 0.36, 1] as const;
/** Text fade-and-lift length (s); Embla `duration` below is tuned to finish in about the same time. */
const TEXT_DURATION = 0.3;

/** Title + paragraph lift in as their slide becomes active (skipped for reduced motion). */
const textVariants = {
  hidden: { opacity: 0, y: 14 },
  shown: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: TEXT_DURATION, delay, ease: EASE },
  }),
};

/**
 * Home-hero text carousel (see docs/features/home.md § Hero carousel). Embla moves the slides;
 * autoplay is driven from component state: hover and focus pause it, any interaction (dot, swipe,
 * arrow key) stops it for the visit (WCAG 2.2.2 pause mechanism), reduced motion disables it. Slides share one flex row, so the viewport always has the height of
 * the tallest slide — no layout shift between slides.
 */
export function HeroCarousel({ slides }: { slides: readonly HeroSlide[] }) {
  const reduceMotion = usePrefersReducedMotion();
  const [autoplay] = useState(() =>
    Autoplay({
      delay: t.autoplayDelay,
      playOnInit: false,
      stopOnInteraction: true,
      stopOnFocusIn: false,
      stopOnMouseEnter: false,
    }),
  );
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, duration: 18 }, [autoplay]);

  const [selected, setSelected] = useState(0);
  /** Set by any user navigation; autoplay then stays off for the rest of the visit. */
  const [interacted, setInteracted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const shouldPlay = !reduceMotion && !interacted && !hovered && !focused;

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla]);

  // A swipe/drag counts as interaction.
  useEffect(() => {
    if (!embla) return;
    const onPointerDown = () => setInteracted(true);
    embla.on("pointerDown", onPointerDown);
    return () => {
      embla.off("pointerDown", onPointerDown);
    };
  }, [embla]);

  // Start/stop the timer whenever the conditions change.
  useEffect(() => {
    if (!embla) return;
    if (shouldPlay) autoplay.play();
    else autoplay.stop();
  }, [embla, autoplay, shouldPlay]);

  const goTo = (index: number) => {
    setInteracted(true);
    embla?.scrollTo(index, reduceMotion);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setInteracted(true);
      embla?.scrollPrev(reduceMotion);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setInteracted(true);
      embla?.scrollNext(reduceMotion);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <LazyMotion features={domAnimation} strict>
        <div ref={viewportRef} className="overflow-hidden" data-hero-viewport>
          <div className="-ml-6 flex touch-pan-y" aria-live={shouldPlay ? "off" : "polite"}>
            {slides.map((slide, index) => {
              const active = index === selected;
              const Title = index === 0 ? "h1" : "p";
              const state = active || reduceMotion ? "shown" : "hidden";
              return (
                <div
                  key={slide.eyebrow}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={t.slideLabel(index + 1, slides.length)}
                  aria-current={active || undefined}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-6"
                >
                  <Eyebrow tone="inverse">{slide.eyebrow}</Eyebrow>
                  <m.div initial={false} animate={state} variants={textVariants} custom={0}>
                    <Title
                      id={index === 0 ? "hero-heading" : undefined}
                      className="mt-3 font-heading text-display font-semibold text-inverse-foreground"
                    >
                      {slide.titleLines.map((line) => (
                        <span key={line} className="block lg:whitespace-nowrap">
                          <HighlightedText
                            text={line}
                            highlight={slide.highlight}
                            highlightClassName="text-accent"
                          />
                        </span>
                      ))}
                    </Title>
                  </m.div>
                  <m.p
                    initial={false}
                    animate={state}
                    variants={textVariants}
                    custom={0.05}
                    className="mt-hero-stack max-w-lg text-body text-inverse-muted"
                  >
                    {slide.description}
                  </m.p>
                </div>
              );
            })}
          </div>
        </div>
      </LazyMotion>

      <div role="group" aria-label={t.dotsLabel} className="mt-hero-stack flex items-center">
        {slides.map((slide, index) => (
          <button
            key={slide.eyebrow}
            type="button"
            aria-label={t.goToSlide(index + 1)}
            aria-current={index === selected || undefined}
            onClick={() => goTo(index)}
            className="group grid size-6 place-items-center rounded-full"
          >
            <span
              aria-hidden
              className={cn(
                "block h-1.5 rounded-full transition-[width,background-color] duration-300",
                index === selected
                  ? "w-6 bg-accent"
                  : "w-1.5 bg-inverse-muted/50 group-hover:bg-inverse-foreground",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
