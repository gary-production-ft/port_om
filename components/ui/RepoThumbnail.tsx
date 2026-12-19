"use client";

import Image from "next/image";
import { useState } from "react";
import type { RepoCategory } from "@/config/repos";

interface RepoThumbnailProps {
  src: string;
  alt: string;
  displayName: string;
  category: RepoCategory;
  language: string | null;
}

export function RepoThumbnail({
  src,
  alt,
  displayName,
  category,
  language,
}: RepoThumbnailProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="flex aspect-[16/9] w-full flex-col justify-between bg-[var(--surface)] p-6 text-[var(--fg)]"
        aria-label={alt}
      >
        <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
          <span>{category}</span>
          <span>{language ?? "Code"}</span>
        </div>
        <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {displayName}
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface)]">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
