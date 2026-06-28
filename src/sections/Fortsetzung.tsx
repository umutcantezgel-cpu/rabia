import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Star, Plus, Check } from "lucide-react";
import useDreams from "../hooks/useDreams";

const shimmerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function Fortsetzung({ config }) {
  const [activePromise, setActivePromise] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const { dreams, addDream, toggleDream } = useDreams(config.dreams || []);
  
  const promises = config.promises?.length ? config.promises : ["Für immer an deiner Seite"];
  
  const promiseStars = useMemo(() => {
    return promises.map((promise, index) => ({
      id: index,
      promise,
      left: `${10 + (index * 17) % 80}%`,
      top: `${12 + (index * 23) % 70}%`,
      size: 18 + (index % 3) * 6,
      delay: `${(index * 0.6) % 3}s`
    }));
  }, [promises]);

  const skyStars = useMemo(() => {
    return Array.from({ length: 18 }).map((_, index) => ({
      id: `bg-${index}`,
      left: `${(index * 13) % 100}%`,
      top: `${(index * 19) % 100}%`,
      size: 4 + (index % 4) * 3,
      opacity: 0.3 + (index % 3) * 0.2,
      delay: `${(index * 0.4) % 3}s`
    }));
  }, []);

  return (
    <>
      <section className="relative overflow-hidden bg-moon-haze px-6 py-20 text-white sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-pink-200">
            <Star className="h-5 w-5" />
            <h2 className="font-display text-3xl">Unsere Versprechen</h2>
          </div>
          <p className="mt-3 text-slate-200">
            Jeder Stern trägt ein Versprechen. Tippe, um es zu lesen.
          </p>
          <div className="relative mt-10 h-[320px] rounded-[32px] bg-stardust/60 p-6 border border-white/10">
            {skyStars.map((star) => (
              <span
                key={star.id}
                className="absolute rounded-full bg-white/70 blur-[1px] animate-twinkle"
                style={{
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animationDelay: star.delay
                }}
              />
            ))}
            {promiseStars.map((star) => (
              <button
                key={star.id}
                className="absolute text-pink-200 transition hover:scale-110"
                style={{ left: star.left, top: star.top }}
                onClick={() => setActivePromise(star.promise)}
              >
                <Star
                  className="animate-twinkle drop-shadow-[0_0_12px_rgba(255,224,244,0.6)]"
                  style={{ width: star.size, height: star.size, animationDelay: star.delay }}
                  fill="currentColor"
                  stroke="white"
                  strokeWidth={1}
                />
              </button>
            ))}
            {activePromise && (
              <motion.div
                className="absolute bottom-6 left-6 rounded-2xl bg-white/10 px-4 py-3 text-sm backdrop-blur-md"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {activePromise}
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <motion.div variants={shimmerVariants} initial="hidden" whileInView="visible">
          <div className="flex items-center gap-3 text-pink-500">
            <Sparkles className="h-5 w-5" />
            <h2 className="font-display text-3xl">Unsere Zukunft</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {dreams.map((dream, index) => (
              <motion.div
                key={dream.id || index}
                className={`glass rounded-3xl p-6 border border-white/40 cursor-pointer relative transition-all ${dream.done ? 'opacity-60 grayscale-[50%]' : ''}`}
                whileHover={{ y: -4 }}
                onClick={() => toggleDream(dream.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="text-3xl">{dream.icon || "✨"}</div>
                  {dream.done && (
                    <div className="bg-pink-500 rounded-full p-1 text-white shadow-sm">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <h3 className={`mt-3 font-display text-2xl ${dream.done ? 'line-through text-text-muted' : ''}`}>{dream.title}</h3>
                {dream.description && <p className="mt-2 text-text-soft text-sm">{dream.description}</p>}
              </motion.div>
            ))}

            {/* Add new dream card */}
            <motion.div className="glass rounded-3xl p-6 border border-white/40 border-dashed flex flex-col justify-center items-center min-h-[160px]">
              <input
                type="text"
                placeholder="Ein neuer Traum..."
                className="w-full bg-transparent border-b border-pink-200 focus:border-pink-500 outline-none px-2 py-2 mb-4 text-center placeholder:text-text-soft/60"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    addDream(newTitle);
                    setNewTitle("");
                  }
                }}
              />
              <button
                className="flex items-center gap-2 bg-pink-100 hover:bg-pink-200 text-pink-700 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                onClick={() => {
                  addDream(newTitle);
                  setNewTitle("");
                }}
              >
                <Plus className="w-4 h-4" /> Hinzufügen
              </button>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
}