/**
 * Capa Presentation: tarjeta de sección con título, subtítulo y contenido.
 * Con animación al entrar en viewport.
 */

import type { SectionContent } from '../../domain';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './SectionCard.css';

interface SectionCardProps {
  section: SectionContent;
}

export function SectionCard({ section }: SectionCardProps) {
  const { elementRef, isVisible } = useIntersectionObserver({
    threshold: 0.2,
    rootMargin: '0px',
    triggerOnce: true,
  });

  return (
    <article
      ref={elementRef as React.RefObject<HTMLElement>}
      className={`section-card ${isVisible ? 'section-card--visible' : ''}`}
      id={section.id}
      aria-labelledby={`${section.id}-title`}
    >
      {section.emoji && (
        <span className="section-card__emoji" aria-hidden="true">
          {section.emoji}
        </span>
      )}
      <h2 id={`${section.id}-title`} className="section-card__title">
        {section.title}
      </h2>
      {section.subtitle && (
        <p className="section-card__subtitle">{section.subtitle}</p>
      )}
      <p className="section-card__content">{section.content}</p>
    </article>
  );
}
