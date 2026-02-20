/**
 * Capa Presentation: pie de página.
 */

import './Footer.css';

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__text">
        Hecho con 💖 para {name} · {currentYear}
      </p>
    </footer>
  );
}
