/**
 * Capa Application: caso de uso para lanzar confetti.
 * Implementación con canvas nativo (sin dependencias externas).
 */

const COLORS = ['#c44569', '#f8b500', '#e8a0b5', '#9e3654', '#fff'];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
}

export function triggerConfetti(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const context = ctx;
  const particles: Particle[] = [];
  const particleCount = 80;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.7) * 10,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
    });
  }

  let animationId: number;

  function animate() {
    context.clearRect(0, 0, canvas.width, canvas.height);

    let hasActive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15;
      p.rotation += p.rotationSpeed;
      if (p.y < canvas.height + 50) hasActive = true;

      context.save();
      context.translate(p.x, p.y);
      context.rotate((p.rotation * Math.PI) / 180);
      context.fillStyle = p.color;
      context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      context.restore();
    }

    if (hasActive) {
      animationId = requestAnimationFrame(animate);
    }
  }

  animate();
  return () => cancelAnimationFrame(animationId);
}
