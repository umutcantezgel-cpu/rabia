import React from "react";
import { motion } from "framer-motion";
import useTimeTogether from "../hooks/useTimeTogether";

const floatVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2 } }
};

export default function Hero({ config }) {
  const { days, hours, minutes } = useTimeTogether(config.dates?.together);

  return (
    <header className="relative overflow-hidden px-6 py-20 sm:px-10 min-h-screen flex flex-col justify-center">
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="text-center"
          variants={floatVariants}
          initial="hidden"
          animate="visible"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-pink-500">
            {config.meta?.siteTitle || "Unsere Geschichte"}
          </p>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl">
            {config.couple?.partner ? `${config.couple.you} & ${config.couple.partner}` : "Happy Anniversary"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-body">
            {config.couple?.signature || "A living memory crafted from the moments that made us."}
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <div className="glass rounded-full px-6 py-3 shadow-sm border border-white/40">
            <span className="font-semibold">{days}</span> Tage
          </div>
          <div className="glass rounded-full px-6 py-3 shadow-sm border border-white/40">
            <span className="font-semibold">{hours}</span> Stunden
          </div>
          <div className="glass rounded-full px-6 py-3 shadow-sm border border-white/40">
            <span className="font-semibold">{minutes}</span> Minuten
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10">
        {[...Array(16)].map((_, index) => (
          <span
            key={`petal-${index}`}
            className="absolute h-2 w-2 rounded-full bg-white/70 opacity-60 blur-[1px]"
            style={{
              left: `${(index * 7) % 100}%`,
              top: `${(index * 11) % 100}%`,
              animation: `floaty 8s infinite alternate ease-in-out`,
              animationDelay: `${index * 0.4}s`
            }}
          />
        ))}
      </div>
    </header>
  );
}
