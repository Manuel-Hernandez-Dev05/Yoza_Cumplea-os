/**
 * Capa Presentation: componente Hero de la landing.
 */

import type { BirthdayPerson } from '../../domain';
import './Hero.css';

interface HeroProps {
  person: BirthdayPerson;
  onCelebrate?: () => void;
}

export function Hero({ person, onCelebrate }: HeroProps) {
  const displayName = person.nickname ?? person.name;

  return (
    <header className="hero">
      <div className="hero__content">
        <p className="hero__badge hero__badge--animate">
          Feliz cumpleaños 🌸
        </p>
        <h1 className="hero__title hero__title--animate">
          {displayName}
          <span className="hero__title-accent">.</span>
        </h1>
        {onCelebrate && (
          <button
            type="button"
            className="hero__cta hero__cta--animate"
            onClick={onCelebrate}
            aria-label="Esto es para ti"
          >
            Esto es para ti 💖
          </button>
        )}
      </div>
    </header>
  );
}
