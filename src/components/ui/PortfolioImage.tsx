"use client";

import React from "react";
import Image, { ImageProps } from "next/image";
import { IMAGE_BLUR_MAP } from "@/data/imageBlurMap";

/**
 * Reusable Next.js Image wrapper with automatic local WebP blurDataURL placeholders
 * and async decoding so cards never flash blank white boxes on slow/low-end devices.
 */
export function PortfolioImage({
  src,
  placeholder,
  blurDataURL,
  decoding = "async",
  ...rest
}: ImageProps) {
  const srcKey = typeof src === "string" ? src : undefined;
  const autoBlur = srcKey ? IMAGE_BLUR_MAP[srcKey] : undefined;
  const resolvedBlur = blurDataURL || autoBlur;
  const resolvedPlaceholder = placeholder ?? (resolvedBlur ? "blur" : undefined);

  return (
    <Image
      src={src}
      placeholder={resolvedPlaceholder}
      blurDataURL={resolvedBlur}
      decoding={decoding}
      {...rest}
    />
  );
}
