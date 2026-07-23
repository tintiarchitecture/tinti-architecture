"use client";

import { motion } from "framer-motion";

type LogoProps = {
  size?: number;
  color?: string;
  className?: string;
  animated?: boolean;
};

export default function Logo({
  size = 40,
  color = "#111111",
  className = "",
  animated = false,
}: LogoProps) {
  const transition = {
    duration: 0.8,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-60 -60 620 953.33"
      width={size}
      height={(size * 953.33) / 620}
      className={className}
      aria-label="TINTI Architecture"
      role="img"
      initial={animated ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={transition}
    >
      <motion.rect
        x="166.67"
        y="0"
        width="41.67"
        height="833.33"
        fill={color}
        initial={animated ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ ...transition, delay: 0 }}
      />

      <motion.rect
        x="0"
        y="0"
        width="250"
        height="4.17"
        fill={color}
        initial={animated ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ ...transition, delay: 0.15 }}
      />

      <motion.polygon
        points="250 229.78 250 338.66 454.9 833.33 500 833.33 250 229.78"
        fill={color}
        initial={animated ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ ...transition, delay: 0.3 }}
      />
    </motion.svg>
  );
}