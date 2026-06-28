import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Music, Volume2, VolumeX } from "lucide-react";
import { content as defaultConfig } from "./content.config";
import { loadConfig } from "./lib/storage";

// Hooks
import useAudio from "./hooks/useAudio";

// Sections
import Hero from "./sections/Hero";
import JaMoment from "./sections/JaMoment";
import Reise from "./sections/Reise";
import Momente from "./sections/Momente";
import Brief from "./sections/Brief";
import Fortsetzung from "./sections/Fortsetzung";
import Gaestebuch from "./sections/Gaestebuch";

export default function App() {
  const config = useMemo(() => loadConfig() ?? defaultConfig, []);
  
  const [started, setStarted] = useState(false);
  const hasMusic = Boolean(config.music?.source);
  const { isPlaying, play, pause, volume, updateVolume } = useAudio(
    config.music?.source,
    config.music?.volume || 0.5
  );

  const nightMode = useMemo(() => {
    const hour = new Date().getHours();
    return hour >= 0 && hour <= 4;
  }, []);

  const handleOpenGift = async () => {
    setStarted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (hasMusic) {
      await play();
    }
  };

  return (
    <div className={`relative min-h-screen ${nightMode ? "bg-moon-haze" : "bg-blush-bg"} text-text-ink font-body selection:bg-pink-100`}>
      {/* Background Gradients */}
      <div className="fixed inset-0 -z-20 bg-gradient-to-br from-rosewater via-pearl to-aurora opacity-80" />
      <div className="fixed inset-0 -z-20 bg-aurora-soft opacity-40 mix-blend-overlay" />

      {/* Gift Gate */}
      <AnimatePresence>
        {!started && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass max-w-lg rounded-[32px] p-10 text-center border border-white/40 shadow-xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 shadow-sm">
                <Gift className="h-8 w-8 text-pink-500" />
              </div>
              <h1 className="font-display text-3xl">Unsere Geschichte beginnt</h1>
              <p className="mt-3 text-text-body">
                Eine kleine Aufmerksamkeit, nur für uns.
              </p>
              <button
                className="mt-6 rounded-btn bg-pink-500 px-8 py-3 text-white shadow-glow hover:scale-105 transition-transform"
                onClick={handleOpenGift}
              >
                Öffnen
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio Controls */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          className={`glass flex items-center gap-2 rounded-full px-4 py-2 text-sm border border-white/30 shadow-md transition-all hover:bg-white/80 ${
            hasMusic ? "" : "opacity-60"
          }`}
          onClick={() => (isPlaying ? pause() : play())}
          disabled={!hasMusic}
        >
          {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          {hasMusic ? (isPlaying ? "Ton an" : "Ton aus") : "Keine Musik"}
        </button>
        {hasMusic && (
          <div className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs border border-white/30 shadow-md">
            <Music className="h-4 w-4" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(event) => updateVolume(Number(event.target.value))}
              className="w-20 accent-pink-500"
            />
          </div>
        )}
      </div>

      {/* Main Content Sections */}
      {started && (
        <main className="flex flex-col gap-0">
          <Hero config={config} />
          <JaMoment config={config} />
          <Reise config={config} />
          <Momente config={config} />
          <Brief config={config} />
          <Fortsetzung config={config} />
          <Gaestebuch config={config} />
          
          <footer className="px-6 py-10 text-center text-sm text-text-soft sm:px-10 mt-20">
            Crafted with ❤
          </footer>
        </main>
      )}
    </div>
  );
}
