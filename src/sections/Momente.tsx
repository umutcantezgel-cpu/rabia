import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { getCloudinaryUrl } from "../media/cloudinary";

const shimmerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function Momente({ config }) {
  const [voiceNote, setVoiceNote] = useState(false);

  if (!config.gallery || config.gallery.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <motion.div variants={shimmerVariants} initial="hidden" whileInView="visible">
        <div className="flex items-center gap-3 text-pink-500">
          <Sparkles className="h-5 w-5" />
          <h2 className="font-display text-3xl">Erinnerungen</h2>
        </div>
        <p className="mt-3 text-text-soft">
          Zieh die Bilder umher. Langes Drücken lüftet ein Geheimnis.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {config.gallery.map((photo, index) => (
            <motion.div
              key={`photo-${index}`}
              className="relative rounded-3xl bg-white/80 p-4 shadow-glass border border-white/40"
              drag
              whileHover={{ rotate: -2, y: -8 }}
              onPointerDown={() => {
                const timer = setTimeout(() => setVoiceNote(true), 600);
                const clear = () => clearTimeout(timer);
                window.addEventListener("pointerup", clear, { once: true });
                window.addEventListener("pointercancel", clear, { once: true });
              }}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-pink-100 via-white to-lavender pointer-events-none">
                {photo.url || photo.cloudinaryId ? (
                  <img
                    src={photo.url || getCloudinaryUrl(photo.cloudinaryId)}
                    alt={photo.caption || "memory"}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-text-muted">
                    Bild hinzufügen
                  </div>
                )}
              </div>
              <p className="mt-3 text-center text-sm text-text-soft font-medium">
                {photo.caption || "A soft memory"}
              </p>
            </motion.div>
          ))}
        </div>
        <AnimatePresence>
          {voiceNote && (
            <motion.div
              className="mt-6 rounded-2xl bg-white/80 p-4 text-sm shadow-glass border border-white/40"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={() => setVoiceNote(false)}
            >
              Voice Note freigeschaltet. Schließe diese Karte, um fortzufahren.
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}