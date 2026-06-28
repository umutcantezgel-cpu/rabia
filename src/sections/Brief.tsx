import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import useTypewriter from "../hooks/useTypewriter";

const shimmerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function Brief({ config }) {
  const [letterMode, setLetterMode] = useState(config.letterMode || "short");
  const [secretOpen, setSecretOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const typedLetter = useTypewriter(
    letterMode === "short" ? config.letters?.[0]?.paragraphs?.join("\n\n") || "" : config.letters?.[1]?.paragraphs?.join("\n\n") || "",
    28,
    true // started
  );

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:px-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <motion.div variants={shimmerVariants} initial="hidden" whileInView="visible">
          <div className="flex items-center gap-3 text-pink-500">
            <Heart className="h-5 w-5" />
            <h2 className="font-display text-3xl">Ein Liebesbrief</h2>
          </div>
          <div className="mt-6 rounded-[28px] bg-paper p-8 shadow-glass border border-white/40">
            <p className="typewriter font-script text-xl leading-relaxed text-text-body min-h-[150px]">
              {typedLetter}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  letterMode === "short" ? "bg-pink-500 text-white shadow-glow" : "bg-white/70 hover:bg-white"
                }`}
                onClick={() => setLetterMode("short")}
              >
                Kurz
              </button>
              <button
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  letterMode === "long" ? "bg-pink-500 text-white shadow-glow" : "bg-white/70 hover:bg-white"
                }`}
                onClick={() => setLetterMode("long")}
              >
                Lang
              </button>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          variants={shimmerVariants}
          initial="hidden"
          whileInView="visible"
          className="glass rounded-[32px] p-8 border border-white/40"
        >
          <div className="flex items-center gap-3 text-pink-500">
            <Heart className="h-5 w-5" />
            <h2 className="font-display text-2xl">Kleine Rituale</h2>
          </div>
          <p className="mt-4 text-text-soft">
            Tippe auf das Herz, um ein Geheimnis zu lüften.
          </p>
          <button
            className="mt-6 flex items-center gap-2 rounded-full bg-pink-500 px-4 py-2 text-white shadow-glow hover:scale-105 transition-transform"
            onDoubleClick={() => setSecretOpen((prev) => !prev)}
            onClick={() => setClickCount((prev) => prev + 1)}
          >
            <Heart className="h-4 w-4" /> Doppelklick
          </button>
          <AnimatePresence>
            {secretOpen && (
              <motion.div
                className="mt-4 rounded-2xl bg-white/70 p-4 text-sm border border-white/40"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                Du bist mein Liebling für immer. 💖
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
