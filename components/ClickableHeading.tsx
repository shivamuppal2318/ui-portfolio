"use client";

import { HandwrittenTransform } from "./HandwrittenTransform";

interface ClickableHeadingProps {
  children: string;
  className?: string;
}

export function ClickableHeading({
  children,
  className = "",
}: ClickableHeadingProps) {
  const characters = Array.from(children);

  return (
    <span className={className}>
      {characters.map((character, index) => (
        <span key={`${index}-${character}`} className="inline-block">
          {character === " " ? (
            <span className="inline-block w-[0.28em]" />
          ) : (
            <HandwrittenTransform>{character}</HandwrittenTransform>
          )}
        </span>
      ))}
    </span>
  );
}
