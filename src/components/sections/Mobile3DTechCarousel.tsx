"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

export interface TechCarouselItem {
  name: string;
  iconSrc?: string;
  monoBadge?: string;
}

interface Mobile3DTechCarouselProps {
  items: TechCarouselItem[];
  accentColor: string;
  primaryColor: string;
}

interface MeasuredSlot {
  baseX: number;
  width: number;
}

const PILL_GAP = 16;
const AUTO_SPEED_PX_PER_SEC = 46;

export function Mobile3DTechCarousel({
  items,
  accentColor,
  primaryColor,
}: Mobile3DTechCarouselProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glowRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Duplicating items guarantees seamless wrap even on wide tablets (<1024px)
  const loopItems = React.useMemo(() => [...items, ...items], [items]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || loopItems.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      let x = 12;
      pillRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx >= items.length) {
          el.style.opacity = "0";
          return;
        }
        el.style.opacity = "1";
        el.style.transform = `translate3d(${x}px, -50%, 0)`;
        x += el.offsetWidth + PILL_GAP;
      });
      return;
    }

    let stageWidth = stage.clientWidth || 360;
    let slots: MeasuredSlot[] = [];
    let totalWidth = 0;

    const measure = () => {
      stageWidth = stage.clientWidth || 360;
      let cursor = 0;
      slots = pillRefs.current.map((el) => {
        const width = el ? el.offsetWidth : 108;
        const slot = { baseX: cursor, width };
        cursor += width + PILL_GAP;
        return slot;
      });
      totalWidth = Math.max(cursor, stageWidth * 2);
    };

    measure();

    const resizeObserver = new ResizeObserver(() => {
      measure();
    });
    resizeObserver.observe(stage);

    let scrollOffset = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let isVisible = true;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(stage);

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartOffset = scrollOffset;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      scrollOffset =
        ((dragStartOffset - dx) % totalWidth + totalWidth) % totalWidth;
    };

    const onPointerUp = () => {
      isDragging = false;
      lastTime = performance.now();
    };

    stage.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);

      if (!isVisible || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (!isDragging && totalWidth > 0) {
        scrollOffset = (scrollOffset + AUTO_SPEED_PX_PER_SEC * dt) % totalWidth;
      }

      const centerX = stageWidth * 0.5;
      const spreadHalf = Math.max(150, stageWidth * 0.44);
      const cullEdge = stageWidth * 0.68;

      for (let i = 0; i < slots.length; i++) {
        const el = pillRefs.current[i];
        if (!el) continue;

        const { baseX, width } = slots[i];
        let rel =
          ((baseX + width * 0.5 - scrollOffset) % totalWidth + totalWidth) %
          totalWidth;
        if (rel > totalWidth * 0.5) rel -= totalWidth;

        if (Math.abs(rel) > cullEdge) {
          el.style.opacity = "0";
          el.style.transform = "translate3d(-9999px, -50%, 0)";
          continue;
        }

        // t = 0 at exact center spotlight, >0 approaching from right, <0 leaving left
        const t = Math.max(-1.35, Math.min(1.35, rel / spreadHalf));
        // Smooth bell curve: peaks at 1.0 in center, falls off symmetrically to edges
        const focus = Math.exp(-t * t * 2.15);

        const scale = 0.74 + 0.42 * focus; // ~0.76 at sides -> 1.16 at center
        const rotateY = -t * 32; // faces slightly inward from right, flat at center, turns away left
        const tz = -26 + 56 * focus; // pops forward into 3D foreground at center
        const ty = (1 - focus) * 4; // subtle upward orbital arc at center
        const opacity = 0.36 + 0.64 * focus;
        const xPos = centerX + rel - width * 0.5;

        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(focus * 20));
        el.style.transform = `perspective(720px) translate3d(${xPos.toFixed(2)}px, calc(-50% + ${ty.toFixed(2)}px), ${tz.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

        const glowEl = glowRefs.current[i];
        if (glowEl) {
          const glowOpacity = Math.max(0, (focus - 0.58) / 0.42);
          glowEl.style.opacity = glowOpacity.toFixed(2);
        }
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [loopItems]);

  return (
    <div
      ref={stageRef}
      aria-label="Core Tech Stack 3D Carousel"
      className="relative w-full h-[64px] overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
      }}
    >
      {/* Subtle Center Spotlight Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-9 rounded-full opacity-25 dark:opacity-35 blur-md"
        style={{
          background: `radial-gradient(ellipse at center, ${primaryColor}, ${accentColor} 55%, transparent 80%)`,
        }}
      />

      {loopItems.map((tech, idx) => (
        <div
          key={`hero-3d-tech-${tech.name}-${idx}`}
          ref={(node) => {
            pillRefs.current[idx] = node;
          }}
          className="absolute top-1/2 left-0 will-change-transform inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200/85 dark:border-slate-700/80 shadow-[0_8px_18px_-8px_rgba(15,23,42,0.18)] text-[11px] font-bold text-slate-700 dark:text-slate-100 whitespace-nowrap"
          style={{
            transform: "translate3d(-9999px, -50%, 0)",
            backfaceVisibility: "hidden",
          }}
        >
          {/* Active Center Ring Highlight (pure opacity GPU update) */}
          <span
            ref={(node) => {
              glowRefs.current[idx] = node;
            }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-0"
            style={{
              boxShadow: `inset 0 0 0 1.5px ${primaryColor}, 0 6px 18px -4px ${primaryColor}55`,
            }}
          />

          {tech.iconSrc ? (
            <Image
              src={tech.iconSrc}
              alt=""
              width={15}
              height={15}
              className="relative z-10 w-3.5 h-3.5 object-contain shrink-0"
            />
          ) : (
            <span className="relative z-10 w-3.5 h-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[8px] font-black flex items-center justify-center shrink-0">
              {tech.monoBadge}
            </span>
          )}
          <span className="relative z-10">{tech.name}</span>
        </div>
      ))}
    </div>
  );
}
