'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';
import { SLOW_FLOAT_TRANSITION } from './motionTokens';

type Logo3DProps = {
  width?: number;
  height?: number;
  className?: string;
  interactive?: boolean;
  autoRotate?: boolean;
  variant?: 'default' | 'hero' | 'showcase';
};

export function Logo3D({
  width = 400,
  height,
  className = '',
  interactive = false,
  autoRotate = true,
  variant = 'default',
}: Logo3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const isHero = variant === 'hero';
  const isShowcase = variant === 'showcase';
  const resolvedHeight = height ?? Math.round(width * (isHero ? 0.72 : isShowcase ? 0.68 : 0.56));
  const logoWidth = isHero ? width * 0.6 : isShowcase ? width * 0.52 : width * 0.54;
  const stackDepth = isHero ? 10 : isShowcase ? 8 : 6;
  const glowScale = isHero ? 1.45 : isShowcase ? 1.2 : 1;

  return (
    <div
      className={`relative overflow-visible ${className}`}
      style={{
        width,
        height: resolvedHeight,
        perspective: isHero ? '1800px' : '1400px',
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            width: `${glowScale * 100}%`,
            height: `${glowScale * 100}%`,
            background:
              'radial-gradient(circle, rgba(238,43,58,0.18) 0%, rgba(238,43,58,0.08) 30%, transparent 68%)',
          }}
        />
        <div
          className="absolute left-1/2 top-[58%] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            width: `${isShowcase ? 54 : 68}%`,
            height: `${isShowcase ? 18 : 22}%`,
            background: 'radial-gradient(ellipse at center, rgba(50,17,10,0.22) 0%, transparent 72%)',
          }}
        />
      </div>

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
        animate={
          autoRotate && !prefersReducedMotion
            ? {
                rotateY: interactive ? [-10, 10, -10] : [-14, 12, -14],
                rotateX: isHero ? [10, -6, 10] : [8, -5, 8],
                rotateZ: [0, 2, 0, -2, 0],
              }
            : undefined
        }
        transition={{
          ...SLOW_FLOAT_TRANSITION,
          duration: interactive ? 7 : 8,
        }}
      >
        {Array.from({ length: stackDepth }).map((_, index) => {
          const z = -(stackDepth - index) * (isHero ? 10 : 7);
          const darkness = 0.18 + (stackDepth - index) * 0.06;
          const blur = index < stackDepth - 2 ? 0.3 : 0;

          return (
            <div
              key={`depth-${index}`}
              className="absolute flex items-center justify-center"
              style={{
                width: logoWidth,
                transform: `translate3d(${(stackDepth - index) * 0.8}px, ${(stackDepth - index) * 1.15}px, ${z}px)`,
                filter: `brightness(${darkness}) blur(${blur}px)`,
                opacity: 0.96,
              }}
            >
              <Logo width={logoWidth} variant="default" idSuffix={`-3d-depth-${index}`} />
            </div>
          );
        })}

        <div
          className="absolute flex items-center justify-center"
          style={{
            width: logoWidth,
            transform: `translate3d(0, 0, ${isHero ? 28 : 18}px)`,
            filter:
              variant === 'hero'
                ? 'drop-shadow(0 0 42px rgba(238,43,58,0.34)) drop-shadow(0 20px 36px rgba(0,0,0,0.2))'
                : 'drop-shadow(0 0 20px rgba(238,43,58,0.24)) drop-shadow(0 16px 28px rgba(0,0,0,0.14))',
          }}
        >
          <Logo
            width={logoWidth}
            variant={isHero ? 'hero' : isShowcase ? 'subtle' : 'default'}
            idSuffix={`-3d-front-${variant}`}
          />
        </div>

        <div
          className="pointer-events-none absolute rounded-full"
          style={{
            width: logoWidth * 0.34,
            height: logoWidth * 0.16,
            transform: `translate3d(${-logoWidth * 0.1}px, ${-logoWidth * 0.08}px, ${isHero ? 40 : 24}px) rotate(-18deg)`,
            background: 'linear-gradient(90deg, rgba(255,255,255,0.7), rgba(255,255,255,0.05), transparent)',
            filter: 'blur(10px)',
            opacity: 0.75,
          }}
        />
      </motion.div>
    </div>
  );
}
