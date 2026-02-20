/**
 * Capa Presentation: countdown hasta la fecha del cumpleaños.
 */

import type { CountdownResult } from '../../application';
import './Countdown.css';

interface CountdownProps {
  countdown: CountdownResult;
  label?: string;
}

function Pad({ value }: { value: number }) {
  return <span>{String(value).padStart(2, '0')}</span>;
}

export function Countdown({ countdown, label = 'Faltan' }: CountdownProps) {
  const { days, hours, minutes, seconds, isReached } = countdown;

  if (isReached) {
    return (
      <section className="countdown countdown--reached">
        <h2 className="countdown__title">¡Es hoy! 🎉</h2>
        <p className="countdown__subtitle">Disfruta cada momento.</p>
      </section>
    );
  }

  return (
    <section className="countdown" aria-label="Cuenta regresiva">
      <h2 className="countdown__title">{label}</h2>
      <div className="countdown__grid">
        <div className="countdown__item">
          <span className="countdown__value">
            <Pad value={days} />
          </span>
          <span className="countdown__unit">días</span>
        </div>
        <div className="countdown__item">
          <span className="countdown__value">
            <Pad value={hours} />
          </span>
          <span className="countdown__unit">horas</span>
        </div>
        <div className="countdown__item">
          <span className="countdown__value">
            <Pad value={minutes} />
          </span>
          <span className="countdown__unit">min</span>
        </div>
        <div className="countdown__item">
          <span className="countdown__value">
            <Pad value={seconds} />
          </span>
          <span className="countdown__unit">seg</span>
        </div>
      </div>
    </section>
  );
}
