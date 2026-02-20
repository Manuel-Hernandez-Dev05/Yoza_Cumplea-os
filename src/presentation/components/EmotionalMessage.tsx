/**
 * Capa Presentation: mensajes emocionales con aparición secuencial.
 * Cada frase aparece con delay, creando un efecto emocional.
 */

import { useState, useEffect } from 'react';
import './EmotionalMessage.css';

interface EmotionalMessageProps {
  messages: string[];
  delay?: number; // Delay entre frases en ms
}

export function EmotionalMessage({
  messages,
  delay = 400,
}: EmotionalMessageProps) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < messages.length) {
      const timer = setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, messages.length, delay]);

  return (
    <div className="emotional-message">
      {messages.map((message, index) => (
        <p
          key={index}
          className={`emotional-message__line ${
            index < visibleCount ? 'emotional-message__line--visible' : ''
          }`}
          style={{ animationDelay: `${index * delay}ms` }}
        >
          {message}
        </p>
      ))}
    </div>
  );
}
