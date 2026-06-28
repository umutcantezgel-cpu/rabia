import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function JaMoment({ config }: any) {
  const ja = config?.interactions?.jaMoment || {
    question: "Will you be my Valentine?",
    yes: "Yes",
    no: "No",
    afterYesTitle: "Das dachte ich mir.",
    afterYesText: "Für immer und einen Tag. Ich liebe Dich."
  };
  const [noPosition, setNoPosition] = useState(null);
  const [yesScale, setYesScale] = useState(1);
  const [clickCount, setClickCount] = useState(0);
  const [isAccepted, setIsAccepted] = useState(false);
  const noButtonRef = useRef(null);

  const handleNoInteraction = () => {
    setYesScale((prev) => prev + 0.5);
    setClickCount((prev) => prev + 1);

    if (noButtonRef.current) {
      const button = noButtonRef.current;
      const maxX = window.innerWidth - button.offsetWidth - 40;
      const maxY = window.innerHeight - button.offsetHeight - 40;
      
      const x = Math.max(20, Math.random() * maxX);
      const y = Math.max(20, Math.random() * maxY);
      
      setNoPosition({ x, y });
    }
  };

  if (isAccepted) {
    return (
      <section className="flex flex-col items-center justify-center min-h-screen bg-pink-50 p-4">
        <motion.h2 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-4xl md:text-6xl font-bold text-pink-600 mb-6 text-center"
        >
          {ja.afterYesTitle}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-pink-500 mb-8 text-center"
        >
          {ja.afterYesText}
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-8xl md:text-9xl mb-8"
        >
          🥰
        </motion.div>
      </section>
    );
  }

  const getQuestionText = () => {
    if (clickCount === 0) return ja.question;
    if (clickCount === 1) return "You meant to press YES right? 🤨";
    if (clickCount === 2) return "Your hand must have slipped... right? 🥹";
    if (clickCount === 3) return "I'm gonna cry... 😭";
    return "Pretty Please? 🥺😘";
  };

  const getEmoji = () => {
    if (clickCount === 0) return "🥺";
    if (clickCount === 1) return "🤨";
    if (clickCount === 2) return "🥹";
    if (clickCount === 3) return "😭";
    return "💔";
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-pink-50 p-4 overflow-hidden relative">
      <h2 className="text-3xl md:text-5xl font-bold text-pink-600 mb-8 text-center min-h-[80px] flex items-center justify-center transition-all duration-300">
        {getQuestionText()}
      </h2>
      
      <div className="text-8xl md:text-9xl mb-12 transition-all duration-300">
        {getEmoji()}
      </div>
      
      <div className="flex flex-row items-center justify-center gap-8 w-full max-w-md min-h-[100px] relative">
        <motion.button
          animate={{ scale: yesScale }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onClick={() => setIsAccepted(true)}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg z-10 whitespace-nowrap"
        >
          {ja.yes}
        </motion.button>
        
        <motion.button
          ref={noButtonRef}
          onMouseEnter={handleNoInteraction}
          onClick={handleNoInteraction}
          animate={
            noPosition 
              ? { x: noPosition.x, y: noPosition.y, position: 'fixed', top: 0, left: 0 } 
              : {}
          }
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full shadow-lg z-50 whitespace-nowrap"
        >
          {ja.no}
        </motion.button>
      </div>
    </section>
  );
}
