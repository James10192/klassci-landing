"use client";

/*
MIT License

Copyright (c) 2025 Urvish Mali

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

import { useCallback, useState, type KeyboardEvent, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domMax, m, useReducedMotion } from "framer-motion";
import ChevronLeft from "lucide-react/dist/esm/icons/chevron-left";
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right";

/**
 * Adapted from useLayouts' Rolling Card Stack (MIT).
 * Source: https://uselayouts.com/docs/components/rolling-card-stack
 * Retains its wrapping relativePosition, tiered widths and upward offsets,
 * drag thresholds, and spring dynamics. Uses KLASSCI's existing Framer Motion
 * lazy boundary, accessible fixed-size controls, and theme tokens. No stock
 * images, autoplay, device simulator, external requests or new dependencies.
 */
export type CardItem = {
  id: string;
  caption: string;
  title: string;
  description: string;
  icon: ReactNode;
};

type Locale = "fr" | "en";
const labels = {
  fr: { carousel: "Étapes de notre accompagnement", previous: "Étape précédente", next: "Étape suivante", step: "Étape", of: "sur", swipe: "Faites glisser ou choisissez une étape" },
  en: { carousel: "Stages of our support", previous: "Previous stage", next: "Next stage", step: "Stage", of: "of", swipe: "Swipe or choose a stage" },
} as const;

// Same spring and cascading widths/offsets as the published component,
// scaled slightly for the three-stage editorial deck.
const springConfig = { type: "spring" as const, stiffness: 380, damping: 30, mass: 0.75 };
const tierWidths = [100, 90, 80];
const tierOffsets = [0, 42, 84];

function Stack({ cards, locale }: { cards: readonly CardItem[]; locale: Locale }) {
  const t = labels[locale];
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const totalCards = cards.length;

  // Official wraparound algorithm; the empty guard prevents modulo by zero.
  const goTo = useCallback((index: number) => {
    if (totalCards === 0) return;
    setActiveIndex(((index % totalCards) + totalCards) % totalCards);
  }, [totalCards]);
  const handleNext = () => goTo(activeIndex + 1);
  const handlePrev = () => goTo(activeIndex - 1);
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); handleNext(); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); handlePrev(); }
    else if (event.key === "Home") { event.preventDefault(); goTo(0); }
    else if (event.key === "End") { event.preventDefault(); goTo(totalCards - 1); }
  };

  if (!totalCards) return null;

  return (
    <div role="region" aria-label={t.carousel} aria-roledescription={locale === "fr" ? "carrousel" : "carousel"} tabIndex={0}
      data-testid="approach-rolling-stack" data-active-index={activeIndex}
      onKeyDown={handleKeyDown}
      className="grid min-w-0 gap-6 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-10">
      {/* Persistent controls: not just the active slide and not just tiny dots. */}
      <div className="order-2 min-w-0 space-y-2 lg:order-1">
        <div role="group" aria-label={t.carousel} className="grid gap-2">
          {cards.map((card, index) => (
            <button key={card.id} type="button" onClick={() => goTo(index)} aria-pressed={index === activeIndex}
              data-testid={`approach-step-select-${index}`}
              className={`group grid min-h-[4.25rem] min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 ${index === activeIndex ? "border-[#0453cb] bg-[#0453cb] text-white" : "border-border bg-bg-card text-text hover:border-accent"}`}>
              <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-lg font-mono text-xs font-semibold ${index === activeIndex ? "bg-white/15 text-white" : "bg-bg-alt text-accent dark:text-accent-hover"}`}>0{index + 1}</span>
              <span className="min-w-0">
                <span className="block text-base font-semibold leading-tight">{card.title}</span>
                <span className={`mt-1 block text-xs leading-snug ${index === activeIndex ? "text-[#e2edff]" : "text-text-secondary"}`}>{card.caption}</span>
              </span>
              <ChevronRight className="size-4 shrink-0" aria-hidden/>
            </button>
          ))}
        </div>
        <p aria-hidden className="!mt-4 flex items-center gap-2 text-xs text-text-secondary"><span className="inline-block h-px w-5 bg-brand-orange"/>{t.swipe}</p>
      </div>

      <div className="order-1 min-w-0 lg:order-2">
        {/* A shared grid row keeps the full descriptions in normal layout, so
            the tallest card defines the stage; zoom & long translations do
            not get clipped by the source's fixed pixel heights. */}
        <div className="relative isolate grid min-w-0 grid-cols-1 grid-rows-1 pt-[84px]" data-testid="approach-card-stage">
          {cards.map((card, index) => {
            const relativePosition = (index - activeIndex + totalCards) % totalCards;
            const zIndex = totalCards - relativePosition;
            const widthPercent = tierWidths[Math.min(relativePosition, tierWidths.length - 1)];
            const yOffset = tierOffsets[Math.min(relativePosition, tierOffsets.length - 1)];
            const isTop = relativePosition === 0;
            return (
              <m.div key={card.id} data-testid={`approach-card-${index}`} data-approach-step
                aria-hidden={!isTop}
                onClick={() => goTo(index)}
                drag={isTop ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={reduceMotion ? 0 : .4}
                dragMomentum={false}
                onDrag={(_, info) => { if (isTop && !reduceMotion) setDragOffset(info.offset.x); }}
                onDragEnd={(_, info) => {
                  setDragOffset(0);
                  if (!isTop) return;
                  if (info.offset.x < -80 || info.velocity.x < -400) handleNext();
                  else if (info.offset.x > 80 || info.velocity.x > 400) handlePrev();
                }}
                initial={false}
                animate={{ y: -yOffset, width: `${widthPercent}%`, rotate: isTop && !reduceMotion ? dragOffset * .04 : 0, zIndex, opacity: 1 }}
                whileHover={!isTop && !reduceMotion ? { y: -yOffset - 8, transition: { type: "spring", stiffness: 450, damping: 25 } } : undefined}
                transition={reduceMotion ? {duration: 0} : springConfig}
                style={{ gridColumn: 1, gridRow: 1, width: `${widthPercent}%`, transformOrigin: "bottom center", touchAction: "pan-y" }}
                className={`relative min-w-0 self-stretch justify-self-center overflow-hidden rounded-2xl border border-border-strong bg-bg-card shadow-[0_12px_36px_rgba(4,35,76,.10)] dark:shadow-[0_15px_42px_rgba(0,0,0,.32)] ${isTop ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}>
                <header className="flex min-h-[42px] items-center justify-between gap-2 border-b border-border bg-bg-alt px-4 py-2 sm:px-6">
                  <span className="min-w-0 truncate text-xs font-bold text-text sm:text-sm">{card.title}</span>
                  <span className="shrink-0 font-mono text-xs font-semibold text-accent dark:text-accent-hover">0{index + 1}</span>
                </header>
                <div className="relative grid min-h-[13rem] min-w-0 items-center gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_minmax(5.5rem,.44fr)] sm:gap-6 sm:p-7">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[.08em] text-accent dark:text-accent-hover">{card.caption}</p>
                    <h3 className="leading-display mt-3 text-[clamp(1.65rem,3vw,2.6rem)] font-semibold tracking-tight text-text">{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary md:text-base">{card.description}</p>
                  </div>
                  <div aria-hidden className="relative hidden aspect-[.84] min-w-0 overflow-hidden rounded-xl bg-[#0453cb] text-white sm:grid sm:place-items-center">
                    <span className="absolute -right-7 -top-7 size-28 rounded-full border border-white/30"/>
                    <span className="absolute -right-2 -top-2 size-24 rounded-full border border-white/30"/>
                    <span className="absolute left-3 top-3 font-mono text-xs font-semibold text-[#dbeaff]">0{index + 1}</span>
                    <span className="z-10 grid size-16 place-items-center rounded-2xl border border-white/40 bg-white/10 [&>svg]:size-8">{card.icon}</span>
                    <span className="absolute bottom-3 left-3 h-1 w-8 rounded-full bg-[#f58220]"/>
                  </div>
                </div>
              </m.div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span aria-live="polite" aria-atomic="true" className="text-sm font-semibold text-text-secondary">
            {t.step} {activeIndex + 1} {t.of} {totalCards}
            <span className="sr-only"> · {cards[activeIndex].title}</span>
          </span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={handlePrev} aria-label={t.previous} data-testid="approach-prev" className="grid size-11 place-items-center rounded-full border border-border-strong bg-bg-card text-text hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"><ChevronLeft className="size-5" aria-hidden/></button>
            <button type="button" onClick={handleNext} aria-label={t.next} data-testid="approach-next" className="grid size-11 place-items-center rounded-full border border-[#0453cb] bg-[#0453cb] text-white hover:bg-[#0340a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"><ChevronRight className="size-5" aria-hidden/></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RollingCardStack(props: { cards: readonly CardItem[]; locale: Locale }) {
  // The global provider loads domAnimation only. The local domMax boundary is
  // needed for gesture support and uses the same existing package.
  return <LazyMotion features={domMax} strict><MotionConfig reducedMotion="user"><Stack {...props}/></MotionConfig></LazyMotion>;
}
