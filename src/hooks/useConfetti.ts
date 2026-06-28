import { useCallback, useEffect } from 'react';

export function useConfetti() {
  useEffect(() => {
    // Add CSS for confetti animation only once
    const styleId = 'confetti-style';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        @keyframes fall {
          0% { transform: translateY(-10px) rotate(0deg); }
          100% { transform: translateY(100vh) rotate(360deg); }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const triggerConfetti = useCallback((containerId?: string) => {
    const confettiCount = 100;
    const container = containerId ? document.getElementById(containerId) : document.body;
    
    if (!container) return;
    
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      
      // Random properties
      const size = Math.random() * 10 + 5;
      const colors = ['#ff6b9d', '#9d65c9', '#5d54a4', '#f9c5d1', '#f3a0c3'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      confetti.style.width = `${size}px`;
      confetti.style.height = `${size}px`;
      confetti.style.background = color;
      confetti.style.position = 'absolute';
      confetti.style.top = '-10px';
      confetti.style.left = `${Math.random() * 100}%`;
      confetti.style.borderRadius = '50%';
      confetti.style.zIndex = '9999';
      
      // Animation
      confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
      
      // Add to container
      container.appendChild(confetti);
      
      // Remove after animation
      setTimeout(() => {
        confetti.remove();
      }, 5000);
    }
  }, []);

  return { triggerConfetti };
}
