import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const shimmerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function Reise({ config }) {
  if (!config.milestones || config.milestones.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:px-10">
      <motion.div variants={shimmerVariants} initial="hidden" whileInView="visible">
        <div className="flex items-center gap-3 text-pink-500">
          <Sparkles className="h-5 w-5" />
          <h2 className="font-display text-3xl">Unsere Reise</h2>
        </div>
        <div className="relative mt-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-pink-100 before:via-pink-300 before:to-pink-100">
          {config.milestones?.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              className="glass rounded-3xl p-6 transition duration-500 hover:shadow-glow border border-white/40"
              whileHover={{ y: -6 }}
            >
              <div className="flex items-center gap-3 text-2xl">
                <span>{item.emoji}</span>
                <div>
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="text-xs uppercase tracking-[0.3em] text-pink-400">
                    {item.date}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-text-soft">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}