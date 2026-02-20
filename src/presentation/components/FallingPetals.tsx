/**
 * Capa Presentation: pétalos de rosa cayendo lentamente.
 * Animación suave y elegante, optimizada para móvil.
 */

import './FallingPetals.css';

const PETAL_COUNT = 8; // No muchas, solo lo necesario

export function FallingPetals() {
  return (
    <div className="falling-petals" aria-hidden="true">
      {Array.from({ length: PETAL_COUNT }).map((_, i) => (
        <div
          key={i}
          className="petal"
          style={{
            left: `${(i * 12.5) % 100}%`,
            animationDelay: `${i * 1.5}s`,
            animationDuration: `${12 + (i % 4) * 2}s`, // Entre 12-18s
          }}
        />
      ))}
    </div>
  );
}
