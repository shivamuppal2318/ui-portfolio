import { useRef, useEffect } from "react";
import { useScroll, useTransform, MotionValue } from "framer-motion";

type UseScrollZoomReturn = {
  ref: React.RefObject<HTMLDivElement | null>;
  scale: MotionValue<number>;
  opacity: MotionValue<number>;
};

export function useScrollZoom(
  options?: {
    minScale?: number;
    maxScale?: number;
    startOffset?: number;
    endOffset?: number;
  }
): UseScrollZoomReturn {
  const ref = useRef<HTMLDivElement>(null);
  const {
    minScale = 0.85,
    maxScale = 1,
    startOffset = 0.2,
    endOffset = 0.6,
  } = options || {};

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Scale from minScale to maxScale as section enters viewport
  const scale = useTransform(
    scrollYProgress,
    [startOffset, endOffset],
    [minScale, maxScale]
  );

  // Fade in opacity along with scale
  const opacity = useTransform(
    scrollYProgress,
    [startOffset - 0.1, endOffset],
    [0.7, 1]
  );

  return { ref, scale, opacity };
}
