# 🌹 Landing de cumpleaños - Emocional y Cálida

Landing page de cumpleaños hecha con **React**, **TypeScript** y **Vite**, usando **arquitectura limpia en capas**. Diseñada para sentirse cálida y personal, como si alguien que te conoce desde hace años la hubiera hecho con cariño.

## ✨ Características

- 🌸 **Animaciones suaves**: Entrada elegante con fade + slide up
- 🌹 **Pétalos cayendo**: Rosas cayendo lentamente en el fondo
- 💌 **Mensajes emocionales**: Texto que aparece secuencialmente con delay
- 🌷 **Flor central**: Animación de "respiración" suave y delicada
- 📱 **Mobile-first**: Optimizado para celular, animaciones que funcionan bien
- 🎨 **Paleta pastel**: Colores cálidos (rosa, beige, dorado claro)
- ✨ **Animaciones al scroll**: Secciones aparecen al entrar en viewport
- 💖 **Botón especial**: Con pulso suave y glow elegante

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). Para producción: `npm run build` y sirve la carpeta `dist`.

## Personalizar para tu amiga

Edita **`src/infrastructure/constants/birthday.config.ts`**:

- **name**: nombre completo.
- **nickname**: apodo (opcional; si no pones, se usa el nombre).
- **birthDate**: fecha del cumple (año, mes, día). El countdown se calcula hasta esa fecha.
- **message**: mensaje principal que aparece en el hero (por defecto: "Feliz cumpleaños 🌸").

**EMOTIONAL_MESSAGES**: Array de mensajes que aparecen secuencialmente. Puedes personalizar cada frase:
```typescript
export const EMOTIONAL_MESSAGES = [
  'Te conozco desde hace años...',
  'Y aunque el tiempo pasó...',
  'Siempre te guardo cariño.',
  // Añade más frases aquí
];
```

**SECTIONS**: Las tarjetas de texto (título, subtítulo, contenido y emoji). Puedes añadir, quitar o cambiar textos.

## Estructura (arquitectura en capas)

```
src/
├── domain/           # Reglas de negocio y tipos (sin React ni UI)
│   └── types/
├── application/       # Casos de uso (countdown, confetti)
│   └── useCases/
├── infrastructure/    # Configuración, tema, constantes
│   ├── constants/
│   └── theme/
├── presentation/      # UI: componentes y páginas
│   ├── components/
│   └── pages/
├── App.tsx
├── main.tsx
└── index.css
```

- **Domain**: tipos como `BirthdayPerson`, `SectionContent`; sin dependencias de framework.
- **Application**: lógica reutilizable (hooks como `useCountdown`, función `triggerConfetti`).
- **Infrastructure**: datos y tema (config del cumple, colores, fuentes).
- **Presentation**: componentes React y la página que los compone.

Las dependencias van hacia dentro: la presentación usa aplicación e infraestructura, la aplicación usa el dominio, y la infraestructura conoce el dominio para tipar la config.

## Buenas prácticas aplicadas

- ✅ Separación por capas y responsabilidades.
- ✅ Tipado fuerte con TypeScript en todo el proyecto.
- ✅ Componentes presentacionales que reciben datos por props.
- ✅ Un solo lugar para personalizar contenido (`birthday.config.ts`).
- ✅ Accesibilidad básica (etiquetas, `aria-label`, estructura semántica).
- ✅ CSS con variables para tema y estilos mantenibles.
- ✅ Animaciones optimizadas para móvil (will-change, prefers-reduced-motion).
- ✅ IntersectionObserver para animaciones al scroll (mejor performance).
- ✅ Paleta de colores cálida y suave (rosa pastel, beige, dorado claro).
- ✅ Mobile-first: diseño pensado primero para celular.

## Componentes principales

- **FallingPetals**: Pétalos de rosa cayendo lentamente (CSS puro, optimizado).
- **EmotionalMessage**: Mensajes que aparecen secuencialmente con delay.
- **BreathingFlower**: Flor central con animación de respiración suave.
- **Hero**: Entrada principal con animación fade + slide up.
- **SectionCard**: Tarjetas con animación al entrar en viewport.
- **Countdown**: Cuenta regresiva hasta la fecha del cumpleaños.
