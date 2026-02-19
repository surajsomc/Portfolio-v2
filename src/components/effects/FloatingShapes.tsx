"use client";

import { motion } from "framer-motion";

const orbs = [
  { w: 700, h: 600, bg: "rgba(129,140,248,0.14)", top: "-150px", right: "-100px", left: "auto", bottom: "auto", dur: 20, dx: -60, dy: 50 },
  { w: 500, h: 400, bg: "rgba(52,211,153,0.05)", top: "auto", right: "auto", left: "-80px", bottom: "10%", dur: 25, dx: 50, dy: -40 },
  { w: 600, h: 500, bg: "rgba(59,130,246,0.08)", top: "50%", right: "auto", left: "40%", bottom: "auto", dur: 18, dx: -40, dy: -50 },
];

export function FloatingShapes() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.w,
            height: orb.h,
            background: orb.bg,
            filter: "blur(100px)",
            top: orb.top,
            right: orb.right,
            left: orb.left,
            bottom: orb.bottom,
          }}
          animate={{
            x: [0, orb.dx, 0],
            y: [0, orb.dy, 0],
          }}
          transition={{
            duration: orb.dur,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
