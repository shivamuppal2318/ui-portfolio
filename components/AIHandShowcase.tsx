"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Logo3D } from "./Logo3D";
import { SOFT_SPRING } from "./motionTokens";

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function ConstructionMarks({
  progress,
  hoveringCoin,
}: {
  progress: number;
  hoveringCoin: boolean;
}) {
  const guideOpacity = clamp((progress - 0.08) / 0.18) * (1 - clamp((progress - 0.76) / 0.18) * 0.4);
  const outerScale = 0.92 + progress * 0.08;
  const innerScale = 0.82 + progress * 0.06;

  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 h-[min(28vw,240px)] w-[min(28vw,240px)] -translate-x-1/2 -translate-y-1/2"
      animate={{ opacity: hoveringCoin ? guideOpacity * 0.82 : guideOpacity * 0.52 }}
    >
      <motion.div
        className="absolute inset-0 rounded-full border border-[#f3dfcb]/38"
        style={{ scale: outerScale }}
      />
      <motion.div
        className="absolute inset-[18%] rounded-full border border-dashed border-[#ff8c3a]/24"
        style={{ scale: innerScale }}
      />
      <div
        className="absolute inset-[26%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,244,230,0.22) 0%, rgba(255,140,58,0.08) 42%, transparent 74%)",
          filter: "blur(14px)",
        }}
      />
    </motion.div>
  );
}

function CoinStage({ scrollProgress }: { scrollProgress: number }) {
  const [hoveringCoin, setHoveringCoin] = useState(false);
  const formProgress = clamp((scrollProgress - 0.18) / 0.16);
  const revealProgress = clamp((scrollProgress - 0.32) / 0.18);
  const spinProgress = clamp((scrollProgress - 0.46) / 0.4);
  const zoomProgress = clamp((scrollProgress - 0.72) / 0.18);

  const guideOpacity = 1 - revealProgress * 1.08;
  const coinRotateZ = formProgress * 6 - spinProgress * 12;
  const coinScale = 0.18 + formProgress * 0.56 + revealProgress * 0.18 + spinProgress * 0.16 + zoomProgress * 0.58;
  const coinIntroX = (1 - formProgress) * -12;
  const coinIntroY = (1 - formProgress) * 18;
  const cinematicX = spinProgress < 0.25
    ? 0
    : spinProgress < 0.5
      ? (spinProgress - 0.25) * 72
      : spinProgress < 0.75
        ? 18 - (spinProgress - 0.5) * 148
        : -19 + (spinProgress - 0.75) * 76;
  const cinematicY = spinProgress < 0.25
    ? 12 - spinProgress * 38
    : spinProgress < 0.5
      ? 2 + (spinProgress - 0.25) * 84
      : spinProgress < 0.75
        ? 23 - (spinProgress - 0.5) * 92
        : 0 - (spinProgress - 0.75) * 36;
  const scriptedRotateX = spinProgress < 0.33
    ? -10 - spinProgress * 150
    : spinProgress < 0.66
      ? -60 + (spinProgress - 0.33) * 235
      : 18 - (spinProgress - 0.66) * 126;
  const scriptedRotateY = spinProgress < 0.33
    ? spinProgress * 165
    : spinProgress < 0.66
      ? 54 - (spinProgress - 0.33) * 280
      : -38 + (spinProgress - 0.66) * 210;
  const idleX = coinIntroX + revealProgress * 8 + spinProgress * cinematicX;
  const idleY = coinIntroY + (1 - formProgress) * 8 + revealProgress * 4 + spinProgress * cinematicY - zoomProgress * 12;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    e.currentTarget.style.setProperty("--coin-x", `${x * 10}px`);
    e.currentTarget.style.setProperty("--coin-y", `${y * 8}px`);
    e.currentTarget.style.setProperty("--coin-rot-y", `${x * 10}deg`);
    e.currentTarget.style.setProperty("--coin-rot-x", `${y * -7}deg`);
    const intensity = 1.1 + Math.abs(x) * 0.28 + Math.abs(y) * 0.18;
    e.currentTarget.style.setProperty("--glow-intensity", `${intensity}`);
  }

  function handlePointerLeave(e: React.PointerEvent<HTMLDivElement>) {
    setHoveringCoin(false);
    e.currentTarget.style.setProperty("--coin-x", "0px");
    e.currentTarget.style.setProperty("--coin-y", "0px");
    e.currentTarget.style.setProperty("--coin-rot-y", "0deg");
    e.currentTarget.style.setProperty("--coin-rot-x", "0deg");
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-full w-full [--coin-rot-x:0deg] [--coin-rot-y:0deg] [--coin-x:0px] [--coin-y:0px] [--glow-intensity:1]"
      aria-label="Interactive antiagency coin"
    >
      <ConstructionMarks progress={scrollProgress} hoveringCoin={hoveringCoin} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_75%,rgba(194,102,50,0.26),transparent_34%),radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_50%)]" />

      <motion.div
        className="absolute left-1/2 top-[60%] h-20 w-[22rem] -translate-x-1/2 rounded-full blur-3xl"
        animate={{
          opacity: hoveringCoin ? 0.46 : 0.12 + revealProgress * 0.16 + spinProgress * 0.1 + zoomProgress * 0.08,
          scale: hoveringCoin ? 1.12 : 0.9 + spinProgress * 0.24 + zoomProgress * 0.18,
        }}
        transition={{ type: "spring", stiffness: 90, damping: 18 }}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(23,14,12,0.24) 0%, rgba(238,43,58,0.12) 44%, transparent 74%)",
        }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 z-10 h-[min(42vw,340px)] w-[min(42vw,340px)] -translate-x-1/2 -translate-y-1/2"
        style={{
          transformStyle: "preserve-3d",
          scale: coinScale,
          rotateZ: coinRotateZ,
          opacity: clamp((scrollProgress - 0.1) / 0.16),
        }}
        animate={{
          x: hoveringCoin ? `calc(${idleX}px + var(--coin-x))` : `${idleX}px`,
          y: hoveringCoin ? `calc(${idleY}px + var(--coin-y))` : `${idleY}px`,
          rotateX: hoveringCoin ? "var(--coin-rot-x)" : `${scriptedRotateX}deg`,
          rotateY: hoveringCoin ? "var(--coin-rot-y)" : `${scriptedRotateY}deg`,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 22 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full opacity-100 blur-3xl"
          animate={{
            opacity: hoveringCoin ? 0.78 : 0.16 + revealProgress * 0.22 + spinProgress * 0.14 + zoomProgress * 0.08,
            scale: hoveringCoin ? 1.15 : 0.92 + spinProgress * 0.16 + zoomProgress * 0.12,
          }}
          transition={{ duration: 0.35 }}
          style={{
            background:
              "radial-gradient(circle at 50% 46%, rgba(238,43,58,calc(0.26 * var(--glow-intensity))), rgba(205,126,79,calc(0.15 * var(--glow-intensity))) 34%, transparent 70%)",
          }}
        />

        <motion.button
          type="button"
          aria-label="Inspect antiagency coin"
          className="absolute inset-0 rounded-full"
          onHoverStart={() => setHoveringCoin(true)}
          onHoverEnd={() => setHoveringCoin(false)}
          onFocus={() => setHoveringCoin(true)}
          onBlur={() => setHoveringCoin(false)}
        />

        <motion.div
          className="absolute inset-[4%] rounded-full bg-[radial-gradient(circle_at_50%_34%,#f7dfc8_0%,#d19e72_30%,#8f5739_62%,#4e2b1e_100%)] shadow-[inset_0_18px_26px_rgba(255,242,229,0.3),inset_0_-20px_28px_rgba(53,25,17,0.55),0_30px_60px_rgba(39,17,11,0.24)]"
          style={{ opacity: 0.08 + formProgress * 0.92 }}
        />
        <div className="absolute inset-[8%] rounded-full border border-[#fce3ce]/30" />
        <div className="absolute inset-[12%] rounded-full border border-[#5a3321]/40" />
        <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(255,248,241,0.34),rgba(198,135,91,0.26)_34%,rgba(123,71,45,0.9)_72%,rgba(70,36,22,1)_100%)]" />

        <motion.div
          className="absolute inset-[17%] rounded-full overflow-hidden"
          animate={{
            boxShadow: hoveringCoin
              ? "inset 0 0 0 1px rgba(255,245,236,0.16), 0 0 20px rgba(238,43,58,0.16)"
              : "inset 0 0 0 1px rgba(255,245,236,0.08), 0 0 0 rgba(238,43,58,0)",
          }}
          transition={{ duration: 0.28 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_30%,rgba(255,252,247,0.36),transparent_26%),radial-gradient(circle_at_50%_75%,rgba(71,38,24,0.42),transparent_68%)]" />
          <motion.div
            className="absolute left-[14%] top-[16%] h-[20%] w-[52%] rounded-full"
            animate={{
              x: hoveringCoin ? ["-10%", "125%"] : "-40%",
              opacity: hoveringCoin ? [0, 0.82, 0] : 0.08 + revealProgress * 0.16,
            }}
            transition={{
              duration: 1.6,
              repeat: hoveringCoin ? Infinity : 0,
              ease: "easeInOut",
            }}
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.34), transparent)",
              filter: "blur(9px)",
            }}
          />

          <motion.div
            className="absolute left-1/2 top-[39%] h-[26%] w-[22%] -translate-x-1/2 -translate-y-1/2"
            animate={{
              scale: hoveringCoin ? 1.04 : 0.84 + revealProgress * 0.12 + zoomProgress * 0.12,
              opacity: hoveringCoin ? 1 : 0.54 + revealProgress * 0.34,
            }}
            transition={{ duration: 0.28 }}
          >
            <Logo3D width={96} autoRotate={false} className="opacity-95" />
          </motion.div>

          <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 text-center">
            <motion.p
              className="font-display text-[clamp(11px,1vw,14px)] font-semibold uppercase tracking-[0.24em] text-[#fff4ea]"
              animate={{
                opacity: hoveringCoin ? 1 : 0.18 + revealProgress * 0.64,
                letterSpacing: hoveringCoin ? "0.28em" : "0.24em",
              }}
              transition={{ duration: 0.25 }}
              style={{
                textShadow:
                  "0 1px 0 rgba(64,31,19,0.75), 0 0 12px rgba(255,220,198,0.08)",
              }}
            >
              ANTIAGENCY
            </motion.p>
            <p className="mt-1 text-[8px] uppercase tracking-[0.34em] text-[#ffd2b2]/82">
              Token 01
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full border border-[#8d7f75]/24"
        animate={{ opacity: hoveringCoin ? 0.12 : 0.36, scale: hoveringCoin ? 0.94 : 1 }}
        transition={{ duration: 0.25 }}
      />
    </div>
  );
}

export function AIHandShowcase() {
  const ref = useRef<HTMLElement>(null);
  const [sceneProgress, setSceneProgress] = useState(0);
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scrollYProgress = useSpring(rawScrollYProgress, {
    ...SOFT_SPRING,
    stiffness: 44,
    damping: 18,
    mass: 0.72,
  });

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.12, 0.9, 1], [0, 1, 1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0.04, 0.42, 0.82, 1], [0.86, 1, 1.18, 1.56]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      setSceneProgress(value);
    });

    return () => {
      unsubscribe();
    };
  }, [scrollYProgress]);

  return (
    <section ref={ref} id="ai" className="relative h-[420vh]" aria-label="Powered by AI">
      <motion.div
        style={{ opacity: sectionOpacity }}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#fff7ee]"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(33,23,19,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(33,23,19,0.03)_1px,transparent_1px)",
            backgroundSize: "13rem 13rem",
          }}
        />
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-[28rem]"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,140,58,0.12) 0%, rgba(238,43,58,0.06) 38%, transparent 100%)",
            filter: "blur(44px)",
          }}
        />
        <div
          className="pointer-events-none absolute left-1/2 top-[48%] aspect-square w-[min(96vw,860px)] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle, rgba(214,145,95,0.18) 0%, rgba(238,43,58,0.08) 34%, transparent 66%)",
            filter: "blur(58px)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,248,239,0)_0%,rgba(255,248,239,0.18)_62%,rgba(255,248,239,0.54)_100%)]" />

        <div className="relative z-10 flex h-full items-center justify-center px-4 md:px-8">
          <div className="flex w-full max-w-[1360px] items-center justify-center">
            <motion.div
              style={{ scale: sceneScale }}
              className="relative mx-auto h-[min(82vh,920px)] w-[min(82vw,920px)]"
            >
              <CoinStage scrollProgress={sceneProgress} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
