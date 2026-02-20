/**
 * Capa Presentation: flor central con animación de respiración suave.
 * Late delicadamente, como si respirara.
 */

import './BreathingFlower.css';

export function BreathingFlower() {
  return (
    <div className="breathing-flower" aria-hidden="true">
      <div className="breathing-flower__petal breathing-flower__petal--1">🌹</div>
      <div className="breathing-flower__petal breathing-flower__petal--2">🌷</div>
      <div className="breathing-flower__petal breathing-flower__petal--3">🌸</div>
    </div>
  );
}
