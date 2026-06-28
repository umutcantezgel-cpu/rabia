import { useState, useEffect } from "react";

export interface Dream {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  done: boolean;
}

const STORAGE_KEY = "loveflix_dreams";

export default function useDreams(initialDreams: any[] = []) {
  const [dreams, setDreams] = useState<Dream[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Failed to load dreams from localStorage", e);
    }
    
    // Fallback to config
    return initialDreams.map((d, i) => ({
      id: `dream-${Date.now()}-${i}`,
      title: d.title,
      description: d.description || d.text,
      icon: d.icon || "✨",
      done: !!d.done,
    }));
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams));
    } catch (e) {
      console.warn("Failed to save dreams to localStorage", e);
    }
  }, [dreams]);

  const addDream = (title: string, description: string = "", icon: string = "✨") => {
    if (!title.trim()) return;
    
    const newDream: Dream = {
      id: `dream-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      icon,
      done: false,
    };
    
    setDreams(prev => [...prev, newDream]);
  };

  const toggleDream = (id: string) => {
    setDreams(prev => prev.map(d => 
      d.id === id ? { ...d, done: !d.done } : d
    ));
  };

  const removeDream = (id: string) => {
    setDreams(prev => prev.filter(d => d.id !== id));
  };

  return { dreams, addDream, toggleDream, removeDream };
}
