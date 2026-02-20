/**
 * Capa Infrastructure: diseño y tema.
 */

export const theme = {
  colors: {
    primary: '#f4a5c0', // Rosa pastel suave
    primaryLight: '#f8c5d8',
    primaryDark: '#e88ba8',
    accent: '#e6d5b8', // Beige dorado claro
    accentGold: '#d4af37', // Dorado claro para detalles
    background: '#fef9f5', // Beige muy claro
    surface: '#ffffff',
    surfaceSoft: '#fffaf7', // Beige casi blanco
    text: '#5a4a42', // Marrón suave
    textMuted: '#8b7d6b',
    rose: '#f4a5c0', // Rosa para pétalos
  },
  fonts: {
    heading: '"Playfair Display", "Georgia", serif',
    body: '"DM Sans", "Segoe UI", system-ui, sans-serif',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  },
  radii: {
    sm: '8px',
    md: '12px',
    lg: '20px',
    full: '9999px',
  },
  shadows: {
    soft: '0 4px 20px rgba(244, 165, 192, 0.15)',
    medium: '0 8px 30px rgba(244, 165, 192, 0.2)',
    strong: '0 12px 40px rgba(244, 165, 192, 0.25)',
    glow: '0 0 20px rgba(244, 165, 192, 0.3)',
  },
} as const;

export type Theme = typeof theme;
