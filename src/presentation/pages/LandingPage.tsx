/**
 * Capa Presentation: página principal de la landing de cumpleaños.
 * Orquesta componentes y casos de uso.
 */

import { useRef, useCallback, useEffect } from 'react';
import {
  BIRTHDAY_CONFIG,
  SECTIONS,
  EMOTIONAL_MESSAGES,
} from '../../infrastructure';
import { useCountdown, triggerConfetti } from '../../application';
import { Hero } from '../components/Hero';
import { FallingPetals } from '../components/FallingPetals';
import { EmotionalMessage } from '../components/EmotionalMessage';
import { BreathingFlower } from '../components/BreathingFlower';
import { Countdown } from '../components/Countdown';
import { SectionCard } from '../components/SectionCard';
import { Footer } from '../components/Footer';
import './LandingPage.css';

export function LandingPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countdown = useCountdown(BIRTHDAY_CONFIG.birthDate);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  const handleCelebrate = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) triggerConfetti(canvas);
  }, []);

  return (
    <>
      <FallingPetals />
      <canvas
        ref={canvasRef}
        className="confetti-canvas"
        aria-hidden="true"
      />
      <main>
        <Hero person={BIRTHDAY_CONFIG} onCelebrate={handleCelebrate} />
        <section className="emotional-section">
          <EmotionalMessage messages={EMOTIONAL_MESSAGES} delay={400} />
          <BreathingFlower />
        </section>
        <Countdown countdown={countdown} />
        <section className="sections" aria-label="Mensajes">
          {SECTIONS.map((section) => (
            <SectionCard key={section.id} section={section} />
          ))}
        </section>
        <Footer name={BIRTHDAY_CONFIG.name} />
      </main>
    </>
  );
}
