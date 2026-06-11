"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SMOOTH_EASE } from "./motionTokens";

export function Preloader() {
  const [show, setShow] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setShow(false), prefersReducedMotion ? 1400 : 4300);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.section
          className="fixed inset-0 z-[120] grid place-items-center overflow-hidden bg-[#070504] text-[#f6f0df]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(228,1,1,0.22),transparent_24%),radial-gradient(circle_at_12%_86%,rgba(217,255,61,0.08),transparent_26%),linear-gradient(rgba(255,255,255,0.026)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:auto,auto,72px_72px,72px_72px]" />

          <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-6">
            <p className="mb-8 text-xs font-black uppercase tracking-[0.38em] text-[#d9ff3d]">
              Building the loop
            </p>

            <div className="relative aspect-[2/1] w-full max-w-4xl">
              <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="10 28 80 44" aria-hidden="true">
                <defs>
                  <linearGradient id="preloaderRope" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#ffefdd" />
                    <stop offset="42%" stopColor="#e40101" />
                    <stop offset="100%" stopColor="#e40101" />
                  </linearGradient>
                  <linearGradient id="preloaderRopeInner" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="rgba(255,244,230,0.95)" />
                    <stop offset="30%" stopColor="rgba(255,186,168,0.92)" />
                    <stop offset="100%" stopColor="rgba(255,154,154,0.7)" />
                  </linearGradient>
                  <filter id="preloaderGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <clipPath id="preloaderLogoClip">
                    <path d="M59.4335 62.8C55.6335 60.24 39.7384 42.8983 39.7384 42.8983C36.2989 39.6831 31.1838 39.2444 27.3243 41.9232C23.6096 44.5465 22.0512 49.4442 23.9135 53.8511C25.6521 57.9648 30.0686 60.5104 34.6852 59.6696C38.9913 58.8855 42.4816 55.2039 42.6817 50.5682L42.7568 48.8256L48.8324 55.6992L48.8379 65.9801L42.7259 65.9834L42.7093 62.6161C36.0159 67.8148 26.5937 66.8953 21.0343 60.6414C15.4871 54.4009 15.6794 44.8608 21.4941 38.8535C27.3088 32.8462 36.8438 32.3031 43.2741 37.8606L44.2511 38.7568C46.6307 41.1769 48.7705 43.6913 50.9102 46.3368L56.3149 53.0226L61.3636 58.9755C62.6004 60.4337 63.9566 61.6954 65.3569 62.9826C66.7639 64.2775 66.4544 65.327 68.3002 66C68.3002 66 63.2335 65.36 59.4335 62.8Z" />
                    <path d="M57.2216 37.3984C63.8464 32.1952 73.2664 33.0804 78.8446 39.2754C84.4449 45.4937 84.289 55.0205 78.5207 61.07C72.7469 67.1239 63.1888 67.7025 56.743 62.1928C55.6908 61.2932 54.7944 60.3359 53.834 59.283C51.0863 56.2721 48.6261 53.1491 46.0553 49.9628C42.2156 45.2038 43.1033 45.4649 38.5 41.5C37.3384 40.6113 34.7449 35.6282 33.2009 34.7346L33.0002 34.64C33.0649 34.6629 33.1319 34.6947 33.2009 34.7346L42.5002 39.12L46.0553 43.2526L52.5 48.5C52.5 48.5 54.5005 52 59.0002 56C63.5 60 70.1894 60.6968 73.9141 56.9863C77.6399 53.2613 77.7946 47.2451 74.2468 43.3457C70.6989 39.4464 64.63 39.0632 60.5815 42.5828C58.1345 44.744 57.0127 47.8271 57.2326 51.2166L51.1129 44.2964C51.1129 44.2964 50.5967 42.6016 57.2216 37.3984Z" />
                  </clipPath>
                </defs>

                <motion.g
                  initial={{ opacity: 0, scale: 0.9, rotateX: 36 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "50px 50px" }}
                >
                  <path
                    d="M59.4335 62.8C55.6335 60.24 39.7384 42.8983 39.7384 42.8983C36.2989 39.6831 31.1838 39.2444 27.3243 41.9232C23.6096 44.5465 22.0512 49.4442 23.9135 53.8511C25.6521 57.9648 30.0686 60.5104 34.6852 59.6696C38.9913 58.8855 42.4816 55.2039 42.6817 50.5682L42.7568 48.8256L48.8324 55.6992L48.8379 65.9801L42.7259 65.9834L42.7093 62.6161C36.0159 67.8148 26.5937 66.8953 21.0343 60.6414C15.4871 54.4009 15.6794 44.8608 21.4941 38.8535C27.3088 32.8462 36.8438 32.3031 43.2741 37.8606L44.2511 38.7568C46.6307 41.1769 48.7705 43.6913 50.9102 46.3368L56.3149 53.0226L61.3636 58.9755C62.6004 60.4337 63.9566 61.6954 65.3569 62.9826C66.7639 64.2775 66.4544 65.327 68.3002 66C68.3002 66 63.2335 65.36 59.4335 62.8Z"
                    fill="#e40101"
                    opacity="0.26"
                  />
                  <path
                    d="M57.2216 37.3984C63.8464 32.1952 73.2664 33.0804 78.8446 39.2754C84.4449 45.4937 84.289 55.0205 78.5207 61.07C72.7469 67.1239 63.1888 67.7025 56.743 62.1928C55.6908 61.2932 54.7944 60.3359 53.834 59.283C51.0863 56.2721 48.6261 53.1491 46.0553 49.9628C42.2156 45.2038 43.1033 45.4649 38.5 41.5C37.3384 40.6113 34.7449 35.6282 33.2009 34.7346L33.0002 34.64C33.0649 34.6629 33.1319 34.6947 33.2009 34.7346L42.5002 39.12L46.0553 43.2526L52.5 48.5C52.5 48.5 54.5005 52 59.0002 56C63.5 60 70.1894 60.6968 73.9141 56.9863C77.6399 53.2613 77.7946 47.2451 74.2468 43.3457C70.6989 39.4464 64.63 39.0632 60.5815 42.5828C58.1345 44.744 57.0127 47.8271 57.2326 51.2166L51.1129 44.2964C51.1129 44.2964 50.5967 42.6016 57.2216 37.3984Z"
                    fill="#e40101"
                    opacity="0.26"
                  />
                  <g clipPath="url(#preloaderLogoClip)">
                    <motion.rect
                      x="12"
                      y="30"
                      height="40"
                      fill="#e40101"
                      filter="url(#preloaderGlow)"
                      initial={{ width: 0 }}
                      animate={{ width: 76 }}
                      transition={{ duration: prefersReducedMotion ? 1 : 3.25, delay: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <motion.path
                      d="M18 51 C18 34 35 34 49 50 C63 66 82 66 82 50 C82 34 63 34 49 50 C35 66 18 66 18 51"
                      fill="none"
                      stroke="url(#preloaderRope)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      filter="url(#preloaderGlow)"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: prefersReducedMotion ? 1 : 3.25, delay: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </g>
                  <motion.path
                    d="M18 51 C18 34 35 34 49 50 C63 66 82 66 82 50 C82 34 63 34 49 50 C35 66 18 66 18 51"
                    fill="none"
                    stroke="rgba(255,246,236,0.16)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.95"
                  />
                  <motion.path
                    d="M18 51 C18 34 35 34 49 50 C63 66 82 66 82 50 C82 34 63 34 49 50 C35 66 18 66 18 51"
                    fill="none"
                    stroke="url(#preloaderRopeInner)"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    strokeDasharray="2.2 3.4"
                    animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -18] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.path
                    d="M18 51 C18 34 35 34 49 50 C63 66 82 66 82 50 C82 34 63 34 49 50 C35 66 18 66 18 51"
                    fill="none"
                    stroke="rgba(255,233,221,0.36)"
                    strokeWidth="0.45"
                    strokeLinecap="round"
                    strokeDasharray="0.6 5"
                    animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, 18] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                  />
                </motion.g>
                <path
                  d="M18 51 C18 34 35 34 49 50 C63 66 82 66 82 50 C82 34 63 34 49 50 C35 66 18 66 18 51"
                  fill="none"
                  stroke="rgba(228,1,1,0.34)"
                  strokeWidth="0.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <motion.div
              className="mt-10 h-1 w-64 overflow-hidden rounded-full bg-[#f6f0df]/10"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0.1 : 0.45 }}
            >
              <motion.span
                className="block h-full rounded-full bg-[#d9ff3d] shadow-[0_0_24px_rgba(217,255,61,0.55)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: prefersReducedMotion ? 1 : 3.25, delay: prefersReducedMotion ? 0.05 : 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
