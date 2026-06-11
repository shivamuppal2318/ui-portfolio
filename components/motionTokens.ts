export const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SOFT_SPRING = {
  stiffness: 68,
  damping: 20,
  mass: 0.5,
};

export const FLOAT_TRANSITION = {
  duration: 6,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export const SLOW_FLOAT_TRANSITION = {
  duration: 8,
  repeat: Infinity,
  ease: "easeInOut" as const,
};
