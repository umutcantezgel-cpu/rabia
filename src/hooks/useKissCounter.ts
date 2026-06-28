import { useState, useCallback } from 'react';

export function useKissCounter(): [number, () => void] {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);

    // Create kiss effect
    const kissEffects = document.querySelector('.kiss-effects') || document.body;
    const kissSymbols = ['💋', '💕', '💖', '💗', '😘'];
    
    for (let i = 0; i < 5; i++) {
      const kiss = document.createElement('div');
      kiss.textContent = kissSymbols[Math.floor(Math.random() * kissSymbols.length)];
      kiss.style.position = 'absolute';
      kiss.style.left = Math.random() * 100 + '%';
      kiss.style.top = Math.random() * 100 + '%';
      kiss.style.fontSize = '30px';
      kiss.style.animation = 'float 2s ease-out forwards';
      kiss.style.pointerEvents = 'none';
      kiss.style.zIndex = '1000';
      kissEffects.appendChild(kiss);
      
      setTimeout(() => {
        kiss.remove();
      }, 2000);
    }
  }, []);

  return [count, increment];
}
