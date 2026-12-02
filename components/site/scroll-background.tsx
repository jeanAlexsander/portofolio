"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Latar "aurora" yang bergerak halus mengikuti scroll.
 * Hanya memakai transform/opacity (GPU-friendly) dan otomatis diam
 * saat pengguna mengaktifkan prefers-reduced-motion.
 */
export function ScrollBackground() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const yA = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const xA = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const yB = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const xB = useTransform(scrollYProgress, [0, 1], [0, -130]);

  const scaleC = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.25, 1.05]);
  const opacityC = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.8, 0.5]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        style={reduceMotion ? undefined : { x: xA, y: yA }}
        className="absolute -left-40 top-[-12%] size-[420px] rounded-full bg-accent/20 blur-[120px] will-change-transform dark:bg-accent/25 sm:size-[560px]"
      />
      <motion.div
        style={reduceMotion ? undefined : { x: xB, y: yB }}
        className="absolute -right-40 top-[18%] size-[440px] rounded-full bg-cyan-400/10 blur-[130px] will-change-transform dark:bg-cyan-400/10 sm:size-[600px]"
      />
      <motion.div
        style={reduceMotion ? undefined : { scale: scaleC, opacity: opacityC }}
        className="absolute bottom-[-15%] left-1/3 size-[380px] rounded-full bg-accent/15 blur-[120px] will-change-transform dark:bg-accent/20 sm:size-[520px]"
      />
    </div>
  );
}
