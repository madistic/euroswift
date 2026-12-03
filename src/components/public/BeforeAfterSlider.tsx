"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { normalizeImageUrl } from "@/lib/image-url";

export interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforePosition?: string;
  afterPosition?: string;
  beforeLabel?: string;
  afterLabel?: string;
  errorText?: string;
  label?: string;
  hideOnError?: boolean;
}

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeAlt = "Vehicle condition before EuroSwift service",
  afterAlt = "Vehicle condition after EuroSwift service",
  beforePosition = "center center",
  afterPosition = "center center",
  beforeLabel = "Before",
  afterLabel = "After",
  errorText = "Unable to load one or both comparison images. Verify that both URLs are valid and publicly accessible.",
  label = "Before and After image comparison slider",
  hideOnError = true,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<number>(50);
  const rafRef = useRef<number | null>(null);
  const draggingRef = useRef<boolean>(false);

  const [ariaValue, setAriaValue] = useState(50);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterLoaded, setAfterLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const normalizedBefore = normalizeImageUrl(beforeUrl);
  const normalizedAfter = normalizeImageUrl(afterUrl);

  const applySplit = useCallback((percent: number) => {
    const clamped = Math.max(0, Math.min(100, percent));
    splitRef.current = clamped;
    if (containerRef.current) {
      containerRef.current.style.setProperty("--split", `${clamped}%`);
    }
  }, []);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        applySplit(pct);
      });
    },
    [applySplit]
  );

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setAriaValue(Math.round(splitRef.current));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let next = splitRef.current;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      next = splitRef.current - 2;
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next = splitRef.current + 2;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = 100;
    } else {
      return;
    }
    applySplit(next);
    setAriaValue(Math.round(splitRef.current));
  };

  if (!normalizedBefore.valid || !normalizedAfter.valid || hasError) {
    if (hideOnError) return null;
    return (
      <div className="aspect-[16/10] w-full rounded-md border border-[#D0D7DE] bg-[#F4F6F9] flex items-center justify-center p-6 text-center text-xs text-[#8A95A5]">
        {errorText}
      </div>
    );
  }

  const isReady = beforeLoaded && afterLoaded;

  return (
    <div
      ref={containerRef}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={ariaValue}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      style={{ "--split": "50%" } as React.CSSProperties}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[#D0D7DE] bg-[#0B2046]/5 select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0072C6]"
    >
      {/* Loading skeleton */}
      {!isReady && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 animate-pulse bg-[#F4F6F9]"
        />
      )}

      {/* Base Layer: BEFORE image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={normalizedBefore.url}
        alt={beforeAlt}
        loading="lazy"
        decoding="async"
        draggable={false}
        onLoad={() => setBeforeLoaded(true)}
        onError={() => setHasError(true)}
        style={{ objectPosition: beforePosition }}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />

      {/* Overlay Layer: AFTER image clipped from the left */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={normalizedAfter.url}
        alt={afterAlt}
        loading="lazy"
        decoding="async"
        draggable={false}
        onLoad={() => setAfterLoaded(true)}
        onError={() => setHasError(true)}
        style={{
          objectPosition: afterPosition,
          clipPath: "inset(0 0 0 var(--split, 50%))",
        }}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none will-change-[clip-path]"
      />

      {/* Corner Labels */}
      <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-sm bg-[#0B2046]/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 z-20 rounded-sm bg-[#FF8000] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
        {afterLabel}
      </span>

      {/* Vertical Divider Line & Center Handle */}
      <div
        aria-hidden="true"
        style={{ left: "var(--split, 50%)" }}
        className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center"
      >
        <div className="h-full w-0.5 bg-white shadow-[0_0_8px_rgba(11,32,70,0.5)]" />
        <div className="absolute flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0B2046] bg-[#FF8000] text-white shadow-md">
          <ChevronLeft className="h-4 w-4 -mr-0.5" />
          <ChevronRight className="h-4 w-4 -ml-0.5" />
        </div>
      </div>
    </div>
  );
}
